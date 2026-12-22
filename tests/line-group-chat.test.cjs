const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

// 公式アカウントをグループに入れても、グループの会話が実績・予定・返信・記録にならないことを確かめる。
const GROUP = 'C' + '0123456789abcdef'.repeat(2);

function setup(status = 200) {
  const c = vm.createContext({ console: { error() {}, log() {} } });
  for (const f of ['コード.js', 'GroupChat.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../gas', f), 'utf8'), c);
  }
  const rows = [], logs = [], fetches = [], touched = [];
  const props = { LINE_CHANNEL_ACCESS_TOKEN: 'dummy' };
  const state = { status };
  c.SpreadsheetApp = { getActiveSpreadsheet: () => ({ getSheetByName: () => ({ appendRow: r => rows.push(r) }) }) };
  c.PropertiesService = { getScriptProperties: () => ({ getProperty: k => props[k] || null, setProperty: (k, v) => { props[k] = v; } }) };
  c.UrlFetchApp = { fetch: url => {
    fetches.push(url);
    return { getResponseCode: () => state.status, getContentText: () => '{"groupName":"テストグループ"}' };
  } };
  c.ContentService = { createTextOutput: t => t };
  c.saveLineMessageLog_ = (...a) => logs.push(a.slice(2));
  for (const n of ['getStaffNameCached_', 'saveLineUserDirectory_', 'saveRegistrationContact_', 'parseVisitResult_', 'parseSchedule_']) {
    c[n] = () => { touched.push(n); return n === 'getStaffNameCached_' ? '佐藤 一郎' : []; };
  }
  const post = (event, source = { type: 'group', groupId: GROUP, userId: 'U1' }) => c.doPost({ postData: { contents: JSON.stringify({
    events: [{ replyToken: 'rt', source, ...event }]
  }) } });
  const say = (text, source) => post({ type: 'message', message: { type: 'text', text } }, source);
  return { rows, logs, fetches, touched, state, post, say };
}

test('group messages never become visits, schedules, registrations, replies or log text', () => {
  const f = setup();
  for (const text of ['山田太郎様 終了', '山田太郎 12/25', '1', '4', 'おつかれさまです']) assert.equal(f.say(text), 'OK');
  assert.deepEqual(f.touched, []);
  assert.deepEqual(f.rows, []);
  assert.equal(f.fetches.filter(u => /reply|push/.test(u)).length, 0);
  assert.doesNotMatch(JSON.stringify(f.logs), /山田|おつかれ|U1/);
});

test('the group ID is noted once, on join or on the first message', () => {
  for (const first of [{ type: 'join' }, { type: 'message', message: { type: 'text', text: 'a' } }]) {
    const f = setup();
    f.post(first);
    f.say('b');
    assert.deepEqual(f.logs, [['グループ参加', '', GROUP, 'グループ名：テストグループ', 'テストグループ']]);
  }
});

test('a group LINE does not confirm is not noted, and is retried later', () => {
  const f = setup(404);
  f.say('a');
  assert.equal(f.logs.length, 0);
  f.state.status = 200;
  f.say('b');
  assert.equal(f.logs.length, 1);
});

test('multi-person rooms are ignored, and one-to-one messages still work', () => {
  const f = setup();
  f.say('山田太郎様 終了', { type: 'room', roomId: 'R1', userId: 'U1' });
  assert.deepEqual([f.touched, f.logs, f.fetches], [[], [], []]);
  f.say('こんにちは', { type: 'user', userId: 'U1' });
  assert.ok(f.touched.includes('parseVisitResult_'));
  assert.equal(f.rows.length, 1);
});
