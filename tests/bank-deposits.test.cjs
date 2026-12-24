// 銀行の入金の自動取り込みとお知らせ。名前・金額はすべて架空。
const { test } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const SECRET = 'test-key';
const id = ch => 'U' + ch.repeat(32);
const LINK_HEADERS = ['利用者ID', '公式LINEユーザーID', '続柄', '本人家族確認', 'LIFF用LINEユーザーID', '状態', '招待ハッシュ', '有効期限', '連携日時', '確認者', '送信日時', '利用者名', '閲覧者名', 'メモ'];

function makeSheet(rows) {
  const sheet = {
    rows,
    getLastRow: () => rows.length,
    getLastColumn: () => rows.reduce((m, r) => Math.max(m, r.length), 1),
    getDataRange: () => sheet.getRange(1, 1, Math.max(rows.length, 1), sheet.getLastColumn()),
    getRange: (row, col, numRows = 1, numCols = 1) => ({
      getValue: () => (rows[row - 1] || [])[col - 1] ?? '',
      getValues: () => Array.from({ length: numRows }, (_, i) => Array.from({ length: numCols }, (_, j) => (rows[row - 1 + i] || [])[col - 1 + j] ?? '')),
      setValue(v) { this.setValues([[v]]); },
      setValues(v) {
        v.forEach((line, i) => line.forEach((cell, j) => {
          const target = rows[row - 1 + i] = rows[row - 1 + i] || [];
          while (target.length < col + j) target.push('');
          target[col - 1 + j] = cell;
        }));
      }
    })
  };
  return sheet;
}

function setup({ mode = 'live', deposits = [], visits = [], schedules = [], reply = '' } = {}) {
  const sheets = {
    '入出金明細': makeSheet([['取引日', '摘要', '入金額', '出金額', '残高', 'メモ', '利用者名', '照合結果'], ...deposits]),
    '利用者マスタ': makeSheet([
      ['利用者名', '振込名義カナ1', '振込名義カナ2', '振込名義カナ3', '1回単価', '利用者ID', '状態', '利用料金区分', '回数券管理'],
      ['山田　太郎', 'ヤマダ タロウ', 'ヤマダ ヤスコ', '', '', 'U001', '利用中', '新料金', ''],
      ['鈴木花子', 'スズキ ハナコ', '', '', 7500, 'U002', '利用中', '旧料金', ''],
      ['佐藤一', 'サトウ キヨシ', '', '', '', 'U003', '利用中', '新料金', ''],
      ['佐藤二', 'サトウ キヨシ', '', '', '', 'U004', '利用中', '新料金', ''],
      ['対象外子', 'タイショウ ガイコ', '', '', 7500, 'U005', '利用中', '旧料金', '対象外']
    ]),
    '利用者LINE連携': makeSheet([
      LINK_HEADERS,
      ['U001', id('a'), '本人', '確認済み', 'L1', '連携済み', '', '', '', '', '', '山田　太郎', '', ''],
      ['U001', id('b'), '長女', '確認済み', 'L2', '連携済み', '', '', '', '', '', '山田　太郎', '', '']
    ]),
    'スタッフ利用者マスタ': makeSheet([['スタッフ名', '利用者名', 'LINE名'], ['担当一郎', '山田太郎', ''], ['担当一郎', '鈴木花子', '']]),
    '訪問予定': makeSheet([['登録日時', 'スタッフ名', '利用者名', '訪問日', '', '', '', '', '状態', '更新日時', '更新内容'], ...schedules]),
    '訪問実績': makeSheet([['受信日時', '種別', 'スタッフ名', '利用者名', '日付', '時刻'], ...visits]),
    '回数券管理': makeSheet([['利用者名', '回数券残数']])
  };
  const ss = { getSheetByName: name => sheets[name] || null };
  const props = { BANK_DEPOSIT_SECRET: SECRET, BANK_DEPOSIT_START_DATE: '2026-12-20', BANK_DEPOSIT_NOTICE_MODE: mode, BANK_DEPOSIT_REPLY: reply };
  const c = vm.createContext({ console: { ...console, error: () => {} } });
  const dir = path.join(__dirname, '../gas');
  fs.readdirSync(dir).filter(n => n.endsWith('.js')).forEach(n => vm.runInContext(fs.readFileSync(path.join(dir, n), 'utf8'), c));
  const pad = n => String(n).padStart(2, '0');
  c.PropertiesService = { getScriptProperties: () => ({
    getProperty: k => (k in props ? props[k] : null), setProperty: (k, v) => { props[k] = v; }, deleteProperty: k => { delete props[k]; } }) };
  c.LockService = { getScriptLock: () => ({ tryLock: () => true, waitLock() {}, releaseLock() {} }) };
  c.SpreadsheetApp = { getActiveSpreadsheet: () => ss, flush() {} };
  c.CacheService = { getScriptCache: () => ({ get: () => null, put() {} }) };
  c.Utilities = {
    Charset: { UTF_8: 'utf8' },
    computeHmacSha256Signature: (v, k) => Array.from(crypto.createHmac('sha256', k).update(v).digest(), b => (b > 127 ? b - 256 : b)),
    formatDate: (d, _tz, f) => f.replace('yyyy', d.getFullYear()).replace('MM', pad(d.getMonth() + 1)).replace('dd', pad(d.getDate()))
      .replace('M/d', (d.getMonth() + 1) + '/' + d.getDate()).replace('H:mm', d.getHours() + ':' + pad(d.getMinutes()))
  };
  const pushes = [];
  let failTo = '';
  c.sendPushMessage_ = (_ss, to, _name, text) => { pushes.push({ to, text }); return { success: to !== failTo }; };
  c.sendTeamNotice_ = (_ss, text) => { pushes.push({ to: 'TEAM', text }); return { success: true }; };
  c.getAdminStaffMap_ = () => ({ byName: { '担当一郎': { name: '担当一郎', messagingLineUserId: id('c'), lineLinkPending: false } } });
  // 回数券の計算そのものは別のテストで見る。ここでは呼ばれた人と結果だけを使う。
  const coupons = {}, updated = [];
  c.updateCouponManagement = name => { updated.push(name); if (coupons.fail) throw new Error('x'); };
  c.readCouponDisplayMap_ = () => ({ '山田太郎': { balance: coupons.balance ?? 4 }, '鈴木花子': { balance: coupons.balance ?? 5 } });
  const send = (data, { ts = String(Date.now()), secret = SECRET } = {}) => {
    const payload = JSON.stringify(data);
    const sig = crypto.createHmac('sha256', secret).update(ts + '.' + payload).digest('hex');
    return c.bankDepositRequest_({ action: 'bankDeposits', ts, payload, sig });
  };
  return { c, ss, sheets, props, pushes, coupons, updated, send, failTo: to => { failTo = to; } };
}

const dep = (over = {}) => ({ id: '20261224100000000001', date: '2026-12-24', summary: '振込 ヤマダ タロウ', amount: 38000, ...over });
const future = days => { const d = new Date(); d.setDate(d.getDate() + days); return d; };
const usedVisit = ['', '終了', '担当一郎', '山田太郎', '12/20', '15:00', '', '', '', ''];

test('a request with a wrong key, an old time or no key set is refused and writes nothing', () => {
  const s = setup();
  assert.equal(s.send({ deposits: [dep()] }, { secret: 'other' }).success, false);
  assert.equal(s.send({ deposits: [dep()] }, { ts: String(Date.now() - 6 * 60 * 1000) }).success, false);
  s.props.BANK_DEPOSIT_SECRET = '';
  assert.equal(s.send({ deposits: [dep()] }, { secret: '' }).success, false);
  assert.equal(s.sheets['入出金明細'].rows.length, 1);
  assert.equal(s.pushes.length, 0);
});

test('a first payment tells the user, the family and the staff, once', () => {
  const at = future(3);
  const s = setup({ schedules: [[new Date(), '担当一郎', '山田太郎', at, '初回訪問（利用者選択） 14:00', '', '', '', '予定', '', '初回訪問 14:00']] });
  const result = s.send({ deposits: [dep({ amount: 6000 })] });
  assert.equal(result.success, true);
  assert.equal(result.added, 1);
  assert.deepEqual(s.pushes.map(p => p.to), [id('a'), id('b'), id('c')]);
  const when = (at.getMonth() + 1) + '月' + at.getDate() + '日（' + '日月火水木金土'[at.getDay()] + '）14時';
  assert.equal(s.pushes[0].text, '山田　太郎様\n\n訪問リハビリ ひろがりです。\n6,000円のご入金を確認いたしました。ありがとうございます。\n\n' + when + 'に、担当スタッフがうかがいます。\nどうぞよろしくお願いいたします。');
  assert.match(s.pushes[2].text, /重要事項説明の動画/);
  const row = s.sheets['入出金明細'].rows[1];
  assert.deepEqual(row.slice(0, 9), ['20261224', '振込 ヤマダ タロウ', 6000, '', '', '', '山田　太郎', '照合済', 'GMO-20261224100000000001']);
  assert.match(row[9], /^送信 .*本人・家族2、スタッフ1/);

  s.send({ deposits: [dep({ amount: 6000 })] });
  assert.equal(s.sheets['入出金明細'].rows.length, 2);
  assert.equal(s.pushes.length, 3);
});

test('later payments show the remaining coupons, and hide them while the balance is negative', () => {
  const s = setup({ visits: [usedVisit] });
  s.send({ deposits: [dep()] });
  assert.match(s.pushes[0].text, /38,000円のご入金を確認いたしました。ありがとうございます。\n\n回数券の残りは4回です。\n\n今後とも/);
  assert.match(s.pushes[2].text, /^お疲れさまです。\n山田　太郎様のご入金38,000円を確認しました。\n\n回数券の残りは4回です。\n\nよろしくお願いします。$/);
  const n = setup({ visits: [usedVisit] });
  n.coupons.balance = -1;
  n.send({ deposits: [dep()] });
  assert.doesNotMatch(n.pushes[0].text, /回数券/);
});

test('half-width and large kana from the bank still match', () => {
  const s = setup();
  s.send({ deposits: [dep({ summary: 'ﾌﾘｺﾐ ﾔﾏﾀﾞ ﾔｽｺ' })] });
  assert.equal(s.sheets['入出金明細'].rows[1][6], '山田　太郎');
  assert.equal(s.c.bankDepositKana_('ｼﾖｳｼﾞ-'), s.c.bankDepositKana_('ショウジー'));
});

test('unclear payments go to the office only and never count as coupons', () => {
  const cases = [
    [dep({ summary: '振込 シラナイ ヒト' }), /名義に合う利用者がいません/],
    [dep({ summary: '振込 サトウ キヨシ' }), /2人以上/],
    [dep({ amount: 12000 }), /金額が料金と合いません/],
    [dep({ summary: '振込 スズキ ハナコ', amount: 8000 }), /金額が料金と合いません/]
  ];
  for (const [item, reason] of cases) {
    const s = setup();
    s.send({ deposits: [item] });
    assert.deepEqual(s.pushes.map(p => p.to), ['TEAM']);
    assert.match(s.pushes[0].text, reason);
    assert.equal(s.sheets['入出金明細'].rows[1][7], '要確認');
    assert.equal(s.updated.length, 0);
  }
  const ex = setup();
  ex.send({ deposits: [dep({ summary: '振込 タイショウ ガイコ', amount: 7500 })] });
  assert.deepEqual(ex.pushes.map(p => p.to), ['TEAM']);
  assert.equal(ex.sheets['入出金明細'].rows[1][7], '照合済');
});

test('someone without LINE is reported to the office, and the staff is still told', () => {
  const s = setup();
  s.send({ deposits: [dep({ summary: '振込 スズキ ハナコ', amount: 37500 })] });
  assert.deepEqual(s.pushes.map(p => p.to), [id('c'), 'TEAM']);
  assert.match(s.pushes[1].text, /電話でお知らせください/);
});

test('trial mode sends one message to the administrator only', () => {
  const s = setup({ mode: 'test' });
  s.send({ deposits: [dep(), dep({ id: '2', summary: '振込 シラナイ ヒト' })] });
  const admin = vm.runInContext('ADMIN_LINE_USER_ID', s.c);
  assert.deepEqual(s.pushes.map(p => p.to), [admin, admin]);
  assert.match(s.pushes[0].text, /お試し/);
  assert.match(s.sheets['入出金明細'].rows[1][9], /^お試し/);
});

test('interest, old payments and bad data are left out', () => {
  const s = setup();
  const r = s.send({ deposits: [dep({ id: '1', summary: '利息' }), dep({ id: '2', date: '2026-12-19' }), dep({ id: '3', amount: -5 }), dep({ id: 'a b' })] });
  assert.deepEqual([r.added, r.skipped, r.invalid], [0, 2, 2]);
  assert.equal(s.pushes.length, 0);
});

test('a payment already typed in by hand is linked, not added or announced again', () => {
  const s = setup({ deposits: [['20261224', '振込', 38000, '', '', '', '山田太郎', '照合済']] });
  const r = s.send({ deposits: [dep()] });
  assert.deepEqual([r.added, r.linked], [0, 1]);
  assert.equal(s.sheets['入出金明細'].rows.length, 2);
  assert.equal(s.pushes.length, 0);
});

test('two equal payments on one day are two payments', () => {
  const s = setup();
  assert.equal(s.send({ deposits: [dep({ id: '1' }), dep({ id: '2' })] }).added, 2);
  assert.equal(s.c.dedupeNyushukkinRows_(s.ss), 0);
});

test('a send that stopped halfway is not repeated but reported', () => {
  const s = setup();
  s.sheets['入出金明細'].rows[0].push('銀行明細ID', '通知');
  s.sheets['入出金明細'].rows.push(['20261224', '振込 ヤマダ タロウ', 38000, '', '', '', '山田　太郎', '照合済', 'GMO-20261224100000000001', '送信中']);
  s.send({ deposits: [dep()] });
  assert.deepEqual(s.pushes.map(p => p.to), ['TEAM']);
  assert.match(s.sheets['入出金明細'].rows[1][9], /途中で止まりました/);
});

test('a failed coupon update or LINE send is reported to the office', () => {
  const s = setup();
  s.coupons.fail = true;
  s.send({ deposits: [dep()] });
  assert.deepEqual(s.pushes.map(p => p.to), ['TEAM']);
  const f = setup();
  f.failTo(id('b'));
  f.send({ deposits: [dep()] });
  assert.match(f.pushes[f.pushes.length - 1].text, /LINEの送信に失敗/);
});

test('a summary cannot become a formula', () => {
  const s = setup();
  s.send({ deposits: [dep({ summary: '=HYPERLINK("x")' })] });
  assert.equal(s.sheets['入出金明細'].rows[1][1][0], "'");
});

test('failures and the authorization deadline are announced once', () => {
  const s = setup();
  s.send({ error: 'HTTP 401' });
  s.send({ error: 'HTTP 401' });
  assert.equal(s.pushes.length, 1);
  const authorizedAt = Math.floor(Date.now() / 1000) - 82 * 86400;
  s.send({ deposits: [], authorizedAt });
  s.send({ deposits: [], authorizedAt });
  assert.equal(s.pushes.length, 2);
  assert.match(s.pushes[1].text, /認可の期限/);
  s.props.BANK_DEPOSIT_LAST_AT = String(Date.now() - 27 * 3600 * 1000);
  assert.equal(s.c.checkBankDepositHeartbeat_(s.ss), true);
});

test('CSV import leaves automatic deposits alone and review rows stay as they are', () => {
  const s = setup({ deposits: [['20261224', '振込 ヤマダ タロウ', 12000, '', '', '', '', '要確認']] });
  assert.equal(s.c.importGmoRows_(s.ss, [['20261225', '振込 ヤマダ タロウ', 38000, 0, 1, ''], ['20261225', 'デビット', 0, 500, 1, '']]), 1);
  s.c.reconcileNyushukkinUsersCore_(s.ss);
  assert.equal(s.sheets['入出金明細'].rows[1][7], '要確認');
});

test('the reply to 入金 works only when switched on, and only for confirmed accounts', () => {
  const today = new Date();
  const day = '' + (today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate());
  const paid = [[day, '振込', 38000, '', '', '', '山田太郎', '照合済']];
  const s = setup({ reply: 'on', deposits: paid });
  assert.match(s.c.bankDepositReply_(s.ss, id('a'), '入金確認'), /38,000円のご入金を確認しております。ありがとうございます。\n回数券の残りは4回です。$/);
  assert.equal(s.c.bankDepositReply_(s.ss, id('f'), '入金'), '');
  assert.equal(s.c.bankDepositReply_(s.ss, id('a'), '入金日を変えたいのですが相談できますか'), '');
  const none = setup({ reply: 'on' });
  assert.match(none.c.bankDepositReply_(none.ss, id('a'), '振り込みました。'), /まだ確認できておりません/);
  const off = setup({ deposits: paid });
  assert.equal(off.c.bankDepositReply_(off.ss, id('a'), '入金'), '');
});
