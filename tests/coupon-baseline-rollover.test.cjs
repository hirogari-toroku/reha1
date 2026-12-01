const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

// 給与確定時に、回数券の基準日を前月末日へ繰り上げる。

function makeSheet(rows) {
  return {
    rows,
    getLastRow: () => rows.length,
    getLastColumn: () => rows.reduce((m, r) => Math.max(m, r.length), 0),
    setFrozenRows() {},
    setColumnWidth() {},
    getDataRange() { return this.getRange(1, 1, rows.length, this.getLastColumn()); },
    getRange: (row, col, numRows = 1, numCols = 1) => ({
      getValues: () => Array.from({ length: numRows }, (_, i) =>
        Array.from({ length: numCols }, (_, j) => {
          const v = (rows[row - 1 + i] || [])[col - 1 + j];
          return v === undefined ? '' : v;
        })),
      setValues: values => values.forEach((line, i) => {
        while (rows.length < row + i) rows.push([]);
        line.forEach((v, j) => { rows[row - 1 + i][col - 1 + j] = v; });
      }),
      setBackground() { return this; },
      setFontColor() { return this; },
      setFontWeight() { return this; }
    })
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

function setup({ users, baselines = [], payments = [], visits = [] } = {}) {
  const sheets = {
    '利用者マスタ': makeSheet([['利用者名', '', '', '', '単価', '利用料金区分', '回数券管理'], ...(users || [
      ['A', '', '', '', 7500, '旧料金', ''],
      ['B', '', '', '', 7500, '旧料金', ''],
      ['対象外の人', '', '', '', 7500, '旧料金', '対象外']
    ])]),
    '回数券基準': makeSheet([['利用者名', '基準日', '基準残数', '管理メモ'], ...baselines]),
    '入出金明細': makeSheet([['取引日', '摘要', '入金額', '出金額', '残高', 'メモ', '利用者名', '照合結果'], ...payments]),
    '訪問実績': makeSheet([['受信日時', '種別', 'スタッフ名', '利用者名', '日付', '時刻'], ...visits])
  };
  const c = vm.createContext({ console: { error() {} } });
  for (const file of ['コード.js', '料金区分.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../gas', file), 'utf8'), c);
  }
  const ss = { getSheetByName: name => sheets[name] || null, insertSheet: name => { sheets[name] = makeSheet([]); return sheets[name]; } };
  c.Utilities = { formatDate };
  c.SpreadsheetApp = { getActiveSpreadsheet: () => ss, flush() {} };
  const recalculated = [];
  c.updateCouponManagement = name => recalculated.push(name === undefined ? 'all' : name);
  return { c, ss, sheets, recalculated };
}

const octoberData = {
  baselines: [['A', '2026/08/29', 4, '開始'], ['B', '2026/09/08', 4, '開始']],
  payments: [
    ['20260929', '振込', 52500, 0, 0, '', 'A', '照合済'],   // 7回
    ['20261004', '振込', 7500, 0, 0, '', 'A', '照合済'],    // 1回
    ['20261102', '振込', 45000, 0, 0, '', 'A', '照合済'],   // 11月なので10月末の締めには入らない
    ['20261005', '振込', 30000, 0, 0, '', 'A', '未照合']    // 未照合は数えない
  ],
  visits: [
    [d(8, 29), '終了', 'S', 'A', d(8, 29), '19:00'],       // 基準日当日は基準残数に含まれている
    [d(9, 3), '終了', 'S', 'A', d(9, 3), '19:00'],
    [d(9, 11), '終了', 'S', 'A', d(9, 11), '19:00'],
    [d(10, 8), '終了', 'S', 'A', d(10, 8), '19:00'],
    [d(11, 2), '終了', 'S', 'A', '10/30', '12:00'],         // 11/2に登録した10/30の訪問は10月分
    [d(11, 5), '終了', 'S', 'A', d(11, 5), '19:00'],        // 11月は入らない
    [d(10, 1), '終了', 'S', 'B', d(10, 1), '19:00'],
    [d(10, 1), '終了', 'S', '対象外の人', d(10, 1), '19:00']
  ]
};

test('closing October moves the baseline to 10/31 with the balance at that day', () => {
  const s = setup(octoberData);
  const result = s.c.rollCouponBaselinesToMonthEnd_(s.ss, '2026-10');
  assert.equal(result.updatedCount, 2);
  const rows = s.sheets['回数券基準'].rows;
  assert.equal(rows.length, 5, '上書きせず行を追加する');
  // A: 4 + 8回分の入金（52,500 + 7,500） − 4回の利用（9/3, 9/11, 10/8, 10/30） = 8
  assert.deepEqual(rows[3].slice(0, 3), ['A', '2026/10/31', 8]);
  assert.match(rows[3][3], /2026年10月分の給与確定時に繰り上げ。10\/31時点 残数8回/);
  assert.match(rows[3][3], /入金8回・利用4回/);
  // B: 4 + 0 − 1 = 3
  assert.deepEqual(rows[4].slice(0, 3), ['B', '2026/10/31', 3]);
  assert.ok(!rows.some(r => r[0] === '対象外の人'), '回数券対象外は繰り上げない');
  // 次の計算は追加した行（最新）を基準に使う
  const map = s.c.getCouponBaselineMap_(s.ss);
  assert.equal(map.A.baselineDate, '2026/10/31');
  assert.equal(map.A.baselineBalance, 8);
});

test('closing the same month twice does nothing, and users without a baseline are reported, not rolled', () => {
  const s = setup({ ...octoberData, baselines: [['A', '2026/10/31', 8, '済み']] });
  const result = s.c.rollCouponBaselinesToMonthEnd_(s.ss, '2026-10');
  assert.equal(result.updatedCount, 0);
  assert.deepEqual([...result.skipped], ['B（基準未設定）']);
  assert.equal(s.sheets['回数券基準'].rows.length, 2);
});

test('the payroll hook recalculates the coupon sheet after rolling and never throws', () => {
  const s = setup(octoberData);
  const result = s.c.rollCouponBaselinesForPayroll_(s.ss, '2026-10');
  assert.equal(result.updatedCount, 2);
  assert.deepEqual(s.recalculated, ['all']);
  assert.match(s.c.formatCouponBaselineRolloverText_(result), /基準日を2026\/10\/31へ繰り上げ：A 残数8回、B 残数3回/);

  const broken = setup(octoberData);
  broken.c.getCouponUsers_ = () => { throw new Error('列構成'); };
  const failed = broken.c.rollCouponBaselinesForPayroll_(broken.ss, '2026-10');
  assert.equal(failed.updatedCount, 0);
  assert.match(failed.problems[0], /繰り上げに失敗：列構成/);
});

test('missing sheets or a bad month leave everything untouched', () => {
  const s = setup(octoberData);
  assert.equal(s.c.rollCouponBaselinesToMonthEnd_(s.ss, 'bad').updatedCount, 0);
  assert.equal(s.c.rollCouponBaselinesToMonthEnd_({ getSheetByName: () => null }, '2026-10').updatedCount, 0);
  assert.equal(s.c.couponMonthEndDate_('2026-02').getDate(), 28);
  assert.equal(s.c.couponMonthEndDate_('2026-12').getDate(), 31);
});
