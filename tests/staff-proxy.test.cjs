const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const STAFF = 'U' + '1'.repeat(32), OTHER = 'U' + '2'.repeat(32), ADMIN = 'U' + '3'.repeat(32);
const HEADERS = ['利用者名', '1回単価', '住所', '状態', 'LINE表示名', 'LINEユーザーID', 'LIFF用LINEユーザーID',
  '電話番号', '病名もしくは症状', '紹介者', 'その他', '利用者ID', '紹介者ID', '紹介者名', '紹介元種別',
  'カルテURL', '利用者フォルダURL', '基本情報URL', '利用料金区分', 'LINE連携状況（参照）'];

function setup(options = {}) {
  const c = vm.createContext({ console: { error() {} } });
  for (const file of ['コード.js', 'UserLink.js', '料金区分.js', 'StaffProxy.js', 'GroupChat.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../gas', file), 'utf8'), c);
  }
  const rows = [HEADERS.slice(), HEADERS.map((h, i) => (i === 0 ? '山田 太郎' : h === '利用者ID' ? 'U007' : ''))];
  const written = [];
  let maxRows = options.maxRows || 100, released = 0;
  const width = () => Math.max(...rows.map(r => r.length));
  const sheet = {
    getLastRow: () => rows.length, getLastColumn: width, getMaxRows: () => maxRows,
    insertRowsAfter: (_row, n) => { maxRows += n; },
    getRange(row, col, h = 1, w = 1) {
      if (row + h - 1 > maxRows) throw new Error('範囲外');
      return {
        getValues: () => Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => (rows[row - 1 + y] || [])[col - 1 + x] ?? '')),
        setValue(value) {
          while (rows.length < row) rows.push([]);
          rows[row - 1][col - 1] = value;
          written.push([row, col]);
        }
      };
    }
  };
  c.SpreadsheetApp = { flush() {}, getActiveSpreadsheet: () => ({ getSheetByName: name => (name === '利用者マスタ' ? sheet : null) }) };
  c.LockService = { getScriptLock: () => ({ tryLock: () => !options.busy, releaseLock() { released++; } }) };
  c.Utilities = { formatDate: () => '2026/12/22' };
  c.userLinkVerify_ = token => (token === 'staff' ? { userId: STAFF } : token === 'admin' ? { userId: ADMIN }
    : token === 'other' ? { userId: OTHER } : c.userLinkFail_('LINEでログインし直してください。'));
  c.getStaffName_ = (_ss, id) => (id === STAFF ? '佐藤 一郎' : '未登録');
  c.isAdminLiffUser_ = (_ss, id) => id === ADMIN;
  c.applyCellUpdates_ = (_sheet, updates) => updates.forEach(u => sheet.getRange(u.rowNumber, u.column).setValue(u.value));
  c.bumpReadCache_ = () => {};
  const logs = [], pushes = [];
  c.appendUserRegistrationLog_ = (_ss, row) => logs.push(row);
  c.sendPushMessage_ = (_ss, to, _name, text) => { pushes.push(text); if (options.pushFails) throw new Error('x'); return { success: true }; };
  const cell = (row, header) => rows[row][rows[0].indexOf(header)] ?? '';
  const call = extra => c.staffProxyRequest_(Object.assign({ action: 'staffRegisterUser', accessToken: 'staff',
    userName: '鈴木　花子', address: '見本市見本町1-2-3', birthDate: '1945-03-09' }, extra));
  return { c, rows, written, logs, pushes, cell, call, get released() { return released; } };
}

test('staff register a user with only name, address and birth date', () => {
  const f = setup();
  const result = f.call();
  assert.equal(result.success, true, result.message);
  assert.equal(f.cell(2, '利用者名'), '鈴木 花子');
  assert.equal(f.cell(2, '住所'), '見本市見本町1-2-3');
  assert.equal(f.cell(2, '生年月日'), '1945/03/09');
  assert.equal(f.cell(2, '利用者ID'), 'U008');
  assert.equal(f.cell(2, '利用料金区分'), '新料金');
  assert.equal(f.cell(2, '状態'), '利用中');
  assert.equal(f.cell(2, 'LIFF用LINEユーザーID'), '');
  assert.equal(f.written.some(([row, col]) => row === 3 && col === HEADERS.indexOf('LINE連携状況（参照）') + 1), false);
  assert.equal(f.logs.length, 1); assert.equal(f.released, 1);
  assert.match(f.pushes[0], /鈴木 花子/); assert.doesNotMatch(f.pushes[0], /見本市|1945/);
  assert.match(result.guideText, /hirogari-reha\.com\/guide\//);
});

test('pressing twice, or an existing name, never adds a second row', () => {
  const f = setup();
  f.call();
  const again = f.call({ userName: '鈴木花子' });
  assert.equal(again.duplicate, true); assert.equal(f.rows.length, 3); assert.equal(f.pushes.length, 1);
  assert.equal(f.call({ userName: '山田太郎' }).duplicate, true);
  assert.equal(f.released, 3);
});

test('only a verified staff member or admin can register or see the guide', () => {
  const f = setup();
  for (const accessToken of ['', 'bad', 'other']) {
    for (const action of ['staffRegisterUser', 'staffPaymentGuide']) {
      const result = f.call({ accessToken, action, lineUserId: STAFF });
      assert.equal(result.success, false); assert.equal(result.guideText, undefined);
    }
  }
  assert.equal(f.rows.length, 2);
  assert.equal(f.call({ accessToken: 'admin' }).success, true);
});

test('missing, malformed and formula-like inputs are refused before writing', () => {
  const f = setup();
  for (const bad of [{ userName: ' ' }, { userName: '様' }, { address: '' }, { address: '=IMPORTXML(1)' }, { birthDate: '' },
    { birthDate: '1945-02-30' }, { birthDate: '2999-01-01' }, { birthDate: '1899-01-01' }]) {
    assert.equal(f.call(bad).success, false, JSON.stringify(bad));
  }
  assert.equal(f.written.length, 0);
  assert.equal(setup({ busy: true }).call().success, false);
});

test('a full sheet grows, and a failed notice still reports the registration as done', () => {
  const f = setup({ maxRows: 2, pushFails: true });
  const result = f.call();
  assert.equal(result.success, true); assert.match(result.message, /通知を確認できませんでした/);
  assert.equal(f.cell(2, '利用者名'), '鈴木 花子');
});

test('the guide shows the agreed prices and points to the website for the account', () => {
  const guide = setup().call({ action: 'staffPaymentGuide' });
  assert.equal(guide.success, true);
  assert.match(guide.guideText, /初回：6,000円/);
  assert.match(guide.guideText, /1回 11,000円/);
  assert.match(guide.guideText, /回数券（4回分）：38,000円/);
  assert.match(guide.guideText, /初回訪問日が決まってから、ご利用日の2日前まで/);
  assert.match(guide.guideText, /https:\/\/hirogari-reha\.com\/guide\/#flow/);
});

test('POST routes reach the verified handler and the open GET route does not', () => {
  const f = setup();
  f.c.liffResponse_ = (_e, data) => data;
  const body = { action: 'staffPaymentGuide', accessToken: 'staff' };
  assert.equal(f.c.doPost({ postData: { contents: JSON.stringify(body) } }).success, true);
  assert.equal(f.c.doGet({ parameter: body }).success, false);
});

test('a new user goes right after the last named row even when formula-only rows continue below', () => {
  const f = setup();
  for (let i = 0; i < 5; i++) f.rows.push(HEADERS.map(h => (h === 'LINE連携状況（参照）' ? '式' : '')));
  const result = f.call();
  assert.equal(result.success, true, result.message);
  assert.equal(f.cell(2, '利用者名'), '鈴木 花子');
  assert.equal(f.cell(2, 'LINE連携状況（参照）'), '式');
  assert.equal(f.rows.length, 7);
});
