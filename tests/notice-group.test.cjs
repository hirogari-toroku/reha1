const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

// 同意・利用者申請・スタッフ申請の通知が、選んだグループへ届くことを確かめる。
const GROUP = 'C' + '0123456789abcdef'.repeat(2);

function setup(options = {}) {
  const c = vm.createContext({ console: { error() {}, log() {} } });
  for (const f of ['コード.js', 'ConsentNotice.js', 'Maintenance.js', 'FirstVisit.js', 'GroupChat.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../gas', f), 'utf8'), c);
  }
  const admin = vm.runInContext('ADMIN_LINE_USER_ID', c);
  const props = { LINE_CHANNEL_ACCESS_TOKEN: 'dummy', ...options.props };
  const pushes = [], alerts = [], logs = [], prompts = [];
  c.PropertiesService = { getScriptProperties: () => ({
    getProperty: k => props[k] || null, setProperty: (k, v) => { props[k] = v; }, deleteProperty: k => { delete props[k]; }
  }) };
  const ss = { getSheetByName: () => null };
  c.SpreadsheetApp = { openById: () => ss, getUi: () => ({
    ButtonSet: {}, Button: { OK: 'ok' }, alert: t => alerts.push(t),
    prompt: (_t, body) => { prompts.push(body); return { getSelectedButton: () => options.button || 'ok', getResponseText: () => options.answer }; }
  }) };
  c.Utilities = { formatDate: () => '2026-12' };
  c.UrlFetchApp = { fetch: url => ({
    getResponseCode: () => 200,
    getContentText: () => url.endsWith('/members/count') ? '{"count":3}' : '{"groupName":"テストグループ"}'
  }) };
  c.sendPushMessage_ = (_ss, to, _name, text) => {
    pushes.push({ to, text });
    if (to === GROUP && options.groupThrows) throw new Error('network');
    return { success: !(to === GROUP && options.groupFails), message: '結果' };
  };
  c.importStaffQuestionnaireToStaffMasterCore_ = () => { if (options.importFails) throw new Error('x'); return { message: '' }; };
  c.createAndShareStaffFoldersCore_ = () => ({ message: '' });
  c.appendStaffRegistrationLog_ = (_ss, row) => logs.push(row);
  return { c, admin, props, pushes, alerts, logs, prompts };
}

const chosen = { NOTICE_LINE_GROUP_ID: GROUP };
const STAFF = { namedValues: { '氏名': ['佐藤 一郎'], '住所': ['東京都○○区1-2-3'], '電話番号': ['090-0000-0000'] } };

test('all three notices go to the chosen group only', () => {
  const f = setup({ props: chosen });
  f.c.handleConsentFormSubmit({ namedValues: {} });
  f.c.notifyAdminUserQuestionnaireSubmitted_({}, '山田 太郎', '完了', '');
  f.c.handleStaffQuestionnaireFormSubmit(STAFF);
  assert.deepEqual(f.pushes.map(p => p.to), [GROUP, GROUP, GROUP]);
});

test('without a group, or when the group push fails, the admin still gets the notice', () => {
  let f = setup();
  f.c.handleStaffQuestionnaireFormSubmit(STAFF);
  assert.deepEqual(f.pushes.map(p => p.to), [f.admin]);
  for (const bad of [{ groupFails: true }, { groupThrows: true }]) {
    f = setup({ props: chosen, ...bad });
    f.c.handleStaffQuestionnaireFormSubmit(STAFF);
    assert.deepEqual(f.pushes.map(p => p.to), [GROUP, f.admin]);
  }
});

test('the staff notice carries the name and result only, after the log row', () => {
  let f = setup({ props: chosen });
  assert.equal(f.c.handleStaffQuestionnaireFormSubmit(STAFF).success, true);
  assert.equal(f.logs.length, 1);
  assert.match(f.pushes[0].text, /^【スタッフの新規申請】\n[\s\S]*氏名：佐藤 一郎\n自動処理：完了/);
  assert.doesNotMatch(f.pushes[0].text, /東京都|090-/);
  f = setup({ props: chosen, importFails: true });
  assert.equal(f.c.handleStaffQuestionnaireFormSubmit(STAFF).success, false);
  assert.match(f.pushes[0].text, /自動処理：失敗\n「スタッフ登録処理ログ」/);
});

test('the menu saves the group only after a test message succeeds', () => {
  const known = { LINE_KNOWN_GROUP_IDS: GROUP };
  let f = setup({ props: known, answer: '１' });
  f.c.setupNoticeGroup();
  assert.equal(f.props.NOTICE_LINE_GROUP_ID, GROUP);
  assert.equal(f.props.NOTICE_LINE_GROUP_MEMBERS, '3');
  assert.match(f.prompts[0], /1：テストグループ/);
  for (const o of [{ answer: '1', groupFails: true }, { answer: '2' }, { answer: '' }, { answer: '1', button: 'cancel' }]) {
    f = setup({ props: known, ...o });
    f.c.setupNoticeGroup();
    assert.equal(f.props.NOTICE_LINE_GROUP_ID, undefined);
  }
  f = setup({ props: { ...known, ...chosen }, answer: '0' });
  f.c.setupNoticeGroup();
  assert.equal(f.props.NOTICE_LINE_GROUP_ID, undefined);
});

test('group sends count per member, and group failures are not hidden as tests', () => {
  const f = setup({ props: { NOTICE_LINE_GROUP_MEMBERS: '3' } });
  const at = vm.runInContext('new Date()', f.c);
  const rows = [[at, '送信', '', f.admin, 'a'], [at, '送信', '', GROUP, 'b'], [at, '送信失敗', '', GROUP, 'LINE Push送信失敗：400']];
  const sheet = { getLastRow: () => 4, getRange: () => ({ getValues: () => rows }) };
  const usage = f.c.countLinePushMessages_({ getSheetByName: () => sheet }, '2026-12');
  assert.deepEqual([usage.sent, usage.failed, usage.excludedTestFailures], [4, 1, 0]);
});

test('the remaining admin notices go to the group, and the assigned staff still gets the first visit', () => {
  const f = setup({ props: { ...chosen, NEGATIVE_COUPON_USERS: '[]' } });
  f.c.CacheService = { getScriptCache: () => ({ get: () => null, put() {} }) };
  f.c.saveLiffOperationLog_ = () => {};
  f.c.getAdminStaffMap_ = () => ({ byName: new Proxy({}, { get: () => ({ name: '佐藤 一郎', messagingLineUserId: 'STAFF' }) }) });
  f.c.notifyFirstVisitBooked_({}, { name: '山田 太郎' }, { staffName: '佐藤 一郎' }, '1/5 10:00');
  f.c.notifyLinePushWarningOnce_({ month: '2026-12', linePush: 199 });
  f.c.notifyNewNegativeCoupons_(['山田 太郎']);
  f.c.notifyAdminMaintenance_('点検', '本文');
  f.c.notifyAdminUnregisteredLiffLogin_({}, 'X1', '表示名', 'init');
  f.c.notifyAdminUnregisteredLiffLogin_({}, 'X1', '表示名', 'init');
  assert.deepEqual(f.pushes.map(p => p.to), ['STAFF', GROUP, GROUP, GROUP, GROUP, GROUP]);
});

test('no notice is sent straight to the admin outside sendTeamNotice_', () => {
  const dir = path.join(__dirname, '../gas');
  const src = fs.readdirSync(dir).filter(f => f.endsWith('.js') && f !== 'GroupChat.js')
    .map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
  assert.doesNotMatch(src, /to: ADMIN_LINE_USER_ID|sendPushMessage_\([^;]*?ADMIN_LINE_USER_ID/);
});
