const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

// 2026-10-02 以降の新料金（初回6,000円・単発11,000円・4回セット38,000円）の入金を回数券に換算する。
// 旧料金（1回単価7,500円、入金額÷単価）の計算は変えない。

function makeSheet(rows) {
  return {
    rows,
    cleared: 0,
    getLastRow: () => rows.length,
    getLastColumn: () => rows.reduce((m, r) => Math.max(m, r.length), 0),
    setFrozenRows() {},
    setColumnWidth() {},
    clearContents() { this.cleared++; rows.length = 0; },
    getDataRange() { return this.getRange(1, 1, rows.length, this.getLastColumn()); },
    getRange: (row, col, numRows = 1, numCols = 1) => {
      const range = {
        getValues: () => Array.from({ length: numRows }, (_, i) =>
          Array.from({ length: numCols }, (_, j) => {
            const v = (rows[row - 1 + i] || [])[col - 1 + j];
            return v === undefined ? '' : v;
          })),
        setValues: values => values.forEach((line, i) => {
          while (rows.length < row + i) rows.push([]);
          line.forEach((v, j) => { rows[row - 1 + i][col - 1 + j] = v; });
        }),
        setBackground: () => range, setFontColor: () => range, setFontWeight: () => range, setWrap: () => range
      };
      return range;
    }
  };
}

const pad = n => String(n).padStart(2, '0');
function formatDate(date, _tz, pattern) {
  const y = date.getFullYear(), m = pad(date.getMonth() + 1), d = pad(date.getDate());
  if (pattern === 'yyyy-MM') return `${y}-${m}`;
  if (pattern === 'yyyy-MM-dd') return `${y}-${m}-${d}`;
  if (pattern === 'yyyy/MM/dd') return `${y}/${m}/${d}`;
  if (pattern === 'M/d') return `${date.getMonth() + 1}/${date.getDate()}`;
  return `${y}/${m}/${d}`;
}
const d = (m, day, h = 12) => new Date(2026, m - 1, day, h);

// 利用者マスタ: A 利用者名、E 1回単価、V 利用料金区分、Z 回数券管理（本番と同じ列位置）
const USER_HEADERS = ['利用者名', '', '', '', '1回単価', '', '', '', '', '', '', '', '', '', '利用者ID', '', '', '', '', '', '', '利用料金区分', '', '', '', '回数券管理'];
function userRow(name, price, policy, coupon = '') {
  const row = [name, '', '', '', price, '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', policy, '', '', '', coupon];
  return row;
}
const COUPON_HEADERS = ['利用者名', '回数券残数', '未払い残高', '最終入金日', '最終入金額', '1回単価', '不足金額', '基準日', '基準残数', '基準後入金回数', '基準後利用回数', '当月入金回数', '当月利用回数', '当月不足回数', '確認ステータス', 'メモ'];

function setup({ users, baselines = [], payments = [], visits = [], coupon = [COUPON_HEADERS] } = {}) {
  const sheets = {
    '利用者マスタ': makeSheet([USER_HEADERS, ...users]),
    '回数券基準': makeSheet([['利用者名', '基準日', '基準残数', '管理メモ'], ...baselines]),
    '入出金明細': makeSheet([['取引日', '摘要', '入金額', '出金額', '残高', 'メモ', '利用者名', '照合結果'], ...payments]),
    '訪問実績': makeSheet([['受信日時', '種別', 'スタッフ名', '利用者名', '日付', '時刻'], ...visits]),
    '回数券管理': makeSheet(coupon)
  };
  const ss = { getSheetByName: name => sheets[name] || null };
  const c = vm.createContext({ console: { error() {} } });
  for (const file of ['コード.js', '料金区分.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../gas', file), 'utf8'), c);
  }
  c.Utilities = { formatDate };
  c.SpreadsheetApp = { getActiveSpreadsheet: () => ss, flush() {}, getUi: () => ({ alert() {} }) };
  c.LockService = { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) };
  c.bumpReadCache_ = () => {};
  // 当月は 2026-12 として計算する
  c.Utilities.formatDate = (date, tz, pattern) => pattern === 'yyyy-MM' && Math.abs(date.getTime() - Date.now()) < 1000 ? '2026-12' : formatDate(date, tz, pattern);
  return { c, ss, sheets };
}

const byName = rows => Object.fromEntries(rows.slice(1).map(row => [row[0], row]));
const col = name => COUPON_HEADERS.indexOf(name);

test('the new price table splits one payment into visits, preferring sets, then one first visit, then singles', () => {
  const { c } = setup({ users: [] });
  const count = amount => (c.newPricingCouponBreakdown_(amount) || { count: null }).count;
  assert.equal(count(6000), 1, '初回');
  assert.equal(count(11000), 1, '単発');
  assert.equal(count(38000), 4, '4回セット');
  assert.equal(count(44000), 5, '初回＋4回セット');
  assert.equal(count(17000), 2, '初回＋単発');
  assert.equal(count(49000), 5, '4回セット＋単発');
  assert.equal(count(76000), 8, '4回セット2口');
  assert.equal(count(22000), 2, '単発2回');
  for (const bad of [12000, 7500, 9250, 9500, 37000, 30000, 0, -6000, 'x']) assert.equal(count(bad), null, String(bad));
  assert.equal(c.formatNewPricingBreakdownText_(c.newPricingCouponBreakdown_(44000)), '4回セット1口＋初回1回（5回分）');
  assert.equal(c.formatNewPricingBreakdownText_(c.newPricingCouponBreakdown_(22000)), '単発2回（2回分）');
});

test('legacy counting is amount ÷ unit price exactly as before; new pricing counts each payment by the table', () => {
  const { c } = setup({ users: [] });
  const legacy = { userName: 'A', pricingPolicy: '旧料金' };
  assert.equal(c.couponPaidCount_(legacy, 7500, [{ amount: 52500 }, { amount: 7500 }]), 8);
  assert.equal(c.couponPaidCount_(legacy, 7500, [{ amount: 30220 }]), 4, '端数は切り捨て（従来どおり）');
  assert.equal(c.couponPaidCount_(legacy, 8800, [{ amount: 17600 }]), 2, '利用者ごとの単価を使う');
  assert.equal(c.couponPaidCount_(legacy, 7500, []), 0);
  const fresh = { userName: 'N', pricingPolicy: '新料金' };
  assert.equal(c.couponPaidCount_(fresh, 11000, [{ amount: 6000 }, { amount: 38000 }]), 5);
  assert.equal(c.couponPaidCount_(fresh, 11000, [{ amount: 44000 }]), 5, '合算入金も分解する');
  assert.throws(() => c.couponPaidCount_(fresh, 11000, [{ amount: 6000 }, { amount: 12000, date: d(12, 15) }]), /Nの入金12,000円（2026\/12\/15）は新料金/);
});

const decemberData = {
  users: [
    userRow('A', 7500, ''),            // 旧料金（空欄）
    userRow('B', 7500, '旧料金'),
    userRow('対象外の人', 7500, '', '対象外'),
    userRow('新規　一人目', '', '新料金'),   // 利用者マスタの名前に全角空白
    userRow('新規二人目', '', '新料金')
  ],
  baselines: [
    ['A', '2026/11/30', 0, '11月締め'],
    ['B', '2026/12/03', 3, '12/3の入金・訪問後の残数3回']
  ],
  payments: [
    ['20261202', '振込', 37500, 0, 0, '', 'A', '照合済'],
    ['20261203', '振込', 30000, 0, 0, '', 'B', '照合済'],      // 基準日当日は基準残数に含まれている
    ['20261214', '振込', 6000, 0, 0, '', '新規　一人目', '照合済'],
    ['20261215', '振込', 44000, 0, 0, '', '新規二人目', '照合済'],
    ['20261216', '振込', 11000, 0, 0, '', '新規二人目', '未照合']  // 未照合は数えない
  ],
  visits: [
    [d(12, 5), '終了', 'S', 'A', '12/5', '12:00'],
    [d(12, 13), '終了', 'S', 'A', '12/13', '12:00'],
    [d(12, 3), '終了', 'S', 'B', '12/3', '19:00'],
    [d(12, 14), '終了', 'S', 'B', '12/14', '19:00'],
    [d(12, 21), '終了', 'S', '新規二人目', '12/21', '10:00'],
    [d(12, 21), '終了', 'S', '対象外の人', '12/21', '10:00']
  ]
};

test('legacy users keep their numbers and new-pricing users appear with converted balances', () => {
  const { c, sheets } = setup(decemberData);
  c.updateCouponManagementLocked_();
  const rows = sheets['回数券管理'].rows;
  assert.deepEqual(rows[0], COUPON_HEADERS);
  const out = byName(rows);
  assert.deepEqual(Object.keys(out), ['A', 'B', '新規　一人目', '新規二人目']);

  // 旧料金: 入金額 ÷ 7,500、基準日より後だけ、当月欄も従来どおり
  assert.deepEqual(out.A.slice(1, 15), [3, 0, '2026/12/02', 37500, 7500, 0, '2026/11/30', 0, 5, 2, 5, 2, 0, '残数あり']);
  assert.deepEqual(out.B.slice(1, 15), [2, 0, '', '', 7500, 0, '2026/12/03', 3, 0, 1, 0, 1, 1, '残数あり']);
  assert.equal(out.A[col('メモ')], '11月締め');

  // 新料金: 初回6,000円 → 1回、44,000円 → 5回（初回＋4回セット）。1回単価の欄は「新料金」、基準なしでも「基準未設定」にしない
  assert.deepEqual(out['新規　一人目'].slice(1, 15), [1, 0, '2026/12/14', 6000, '新料金', 0, '', '', 1, 0, 1, 0, 0, '残数あり']);
  assert.deepEqual(out['新規二人目'].slice(1, 15), [4, 0, '2026/12/15', 44000, '新料金', 0, '', '', 5, 1, 5, 1, 0, '残数あり']);
  assert.match(out['新規　一人目'][col('メモ')], /^新料金。入金の内訳：12\/14 6,000円＝初回1回（1回分）$/);
  assert.match(out['新規二人目'][col('メモ')], /12\/15 44,000円＝4回セット1口＋初回1回（5回分）/);
});

test('a visit recorded without the space in the name is still subtracted from that user', () => {
  const { c, sheets } = setup({
    ...decemberData,
    visits: [...decemberData.visits, [d(12, 19), '終了', 'S', '新規一人目', '12/19', '10:00']]
  });
  c.updateCouponManagementLocked_();
  const out = byName(sheets['回数券管理'].rows);
  assert.equal(out['新規　一人目'][col('回数券残数')], 0);
  assert.equal(out['新規　一人目'][col('基準後利用回数')], 1);
  assert.equal(out['新規　一人目'][col('確認ステータス')], 'OK');
});

test('a new-pricing payment that cannot be split stops the whole update before anything is written', () => {
  const { c, sheets } = setup({
    ...decemberData,
    payments: [...decemberData.payments, ['20261216', '振込', 12000, 0, 0, '', '新規二人目', '照合済']]
  });
  assert.throws(() => c.updateCouponManagementLocked_(), /新規二人目の入金12,000円（2026\/12\/16）は新料金（初回6,000円・単発11,000円・4回セット38,000円）の組み合わせに分解できません/);
  assert.equal(sheets['回数券管理'].cleared, 0);
  assert.equal(sheets['回数券管理'].rows.length, 1);
});

test('shortage for a new-pricing user is billed at the single-visit price', () => {
  const { c, sheets } = setup({
    ...decemberData,
    visits: [...decemberData.visits, [d(12, 22), '終了', 'S', '新規　一人目', '12/22', '10:00'], [d(12, 23), '終了', 'S', '新規　一人目', '12/23', '10:00']]
  });
  c.updateCouponManagementLocked_();
  const out = byName(sheets['回数券管理'].rows);
  assert.equal(out['新規　一人目'][col('回数券残数')], -1);
  assert.equal(out['新規　一人目'][col('未払い残高')], 11000);
  assert.equal(out['新規　一人目'][col('当月不足回数')], 1);
  assert.equal(out['新規　一人目'][col('確認ステータス')], '不足');
});

test('targeted refresh after an end visit writes the new-pricing user row the same way', () => {
  const { c, sheets } = setup({ ...decemberData, coupon: [COUPON_HEADERS, ['A', 9], ['新規二人目', 9]] });
  c.updateCouponManagementLocked_('新規二人目');
  const rows = sheets['回数券管理'].rows;
  assert.equal(rows.length, 3, '対象行だけ書き換える');
  assert.equal(rows[1][1], 9, '他の行は触らない');
  assert.deepEqual(rows[2].slice(0, 2), ['新規二人目', 4]);
  assert.equal(rows[2][col('1回単価')], '新料金');
});

test('month-end rollover converts new-pricing payments by the table and creates the first baseline from the whole history', () => {
  const { c, ss, sheets } = setup({
    ...decemberData,
    users: [...decemberData.users, userRow('新規三人目', '', '新料金')],   // 入金も利用もなし
    payments: [...decemberData.payments, ['20261220', '振込', 11000, 0, 0, '', '新規二人目', '照合済'], ['20270105', '振込', 38000, 0, 0, '', '新規二人目', '照合済']],
    visits: [...decemberData.visits, [d(12, 28), '終了', 'S', '新規二人目', '12/28', '10:00'], [new Date(2027, 0, 4), '終了', 'S', '新規二人目', '1/4', '10:00']]
  });
  const result = c.rollCouponBaselinesToMonthEnd_(ss, '2026-12');
  const rows = sheets['回数券基準'].rows;
  const added = rows.slice(3);
  // A: 0 + 5回（37,500÷7,500） − 2 = 3。B: 3 + 0 − 1 = 2（12/3 は基準日当日なので含まれている）
  assert.deepEqual(added.find(r => r[0] === 'A').slice(0, 3), ['A', '2026/12/31', 3]);
  assert.deepEqual(added.find(r => r[0] === 'B').slice(0, 3), ['B', '2026/12/31', 2]);
  // 新規: 基準がなくても開始から数えて最初の基準行を作る。1月の入金・訪問は入らない
  assert.deepEqual(added.find(r => r[0] === '新規　一人目').slice(0, 3), ['新規　一人目', '2026/12/31', 1]);
  const second = added.find(r => r[0] === '新規二人目');
  assert.deepEqual(second.slice(0, 3), ['新規二人目', '2026/12/31', 4], '5回＋1回（12/20 単発）− 2回（12/21・12/28）');
  assert.match(second[3], /新料金。開始からの入金6回・利用2回を反映/);
  assert.ok(!added.some(r => r[0] === '新規三人目'), '入金も利用もない新規には基準行を作らない');
  assert.ok(!added.some(r => r[0] === '対象外の人'));
  assert.deepEqual([...result.skipped], []);
  assert.equal(result.updatedCount, 4);

  // 次の計算は新しい基準行を使う
  const c2 = c;
  c2.updateCouponManagementLocked_();
  const out = byName(sheets['回数券管理'].rows);
  assert.equal(out['新規二人目'][col('基準日')], '2026/12/31');
  assert.equal(out['新規二人目'][col('回数券残数')], 4 + 4 - 1, '基準4 ＋ 1/5 の4回セット − 1/4 の訪問');
});

test('legacy users without a baseline are still skipped by the rollover, and the recalc menu never touches the CSV paste sheet', () => {
  const { c, ss, sheets } = setup({ ...decemberData, baselines: [] });
  const result = c.rollCouponBaselinesToMonthEnd_(ss, '2026-12');
  assert.deepEqual([...result.skipped], ['A（基準未設定）', 'B（基準未設定）']);

  let alerted = '';
  c.SpreadsheetApp.getUi = () => ({ alert: text => { alerted = text; } });
  c.importGmoNyushukkinFromPaste = () => { throw new Error('CSV取込を呼んではいけない'); };
  c.getUnreconciledDepositItems_ = () => [];
  c.recalculateCouponManagement();
  assert.match(alerted, /回数券管理を計算し直しました/);
  assert.match(alerted, /残数少なめ：新規　一人目 1/);
  assert.match(alerted, /基準未設定：A、B/);
  assert.equal(byName(sheets['回数券管理'].rows)['新規二人目'][col('回数券残数')], 4);
});
