const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

// 重要事項説明の同意フォームに回答が届いたら、管理者のLINEへ
// 「お名前・説明者・送信日時」だけの通知が1通届くことを確かめる。
function setup(options = {}) {
  const c = vm.createContext({ console });
  for (const f of ['コード.js', 'ConsentNotice.js', 'GroupChat.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../gas', f), 'utf8'), c);
  }
  const ss = { getSheetByName: () => null, getName: () => '同意フォーム（回答）' };
  c.SpreadsheetApp = { openById: () => ss };
  c.Utilities = { formatDate: () => '1/2 03:04' };
  const pushes = [];
  c.sendPushMessage_ = (_ss, to, name, text) => {
    pushes.push({ to, name, text });
    if (options.pushThrows) throw new Error('LINE API error');
    return { success: true };
  };
  const triggers = [];
  const deleted = [];
  const props = {};
  c.PropertiesService = { getScriptProperties: () => ({ getProperty: k => props[k] || null, setProperty: (k, v) => { props[k] = v; } }) };
  c.ScriptApp = {
    getProjectTriggers: () => (options.existing || []).map(h => ({ getHandlerFunction: () => h })),
    deleteTrigger: t => deleted.push(t.getHandlerFunction()),
    newTrigger: h => ({ forSpreadsheet: () => ({ onFormSubmit: () => ({ create: () => triggers.push(h) }) }) })
  };
  return { c, pushes, triggers, deleted, props };
}

const EVENT = {
  namedValues: {
    'タイムスタンプ': ['2026/12/19 18:06:12'],
    '利用者様のお名前': ['山田 花子'],
    '入力している方': ['本人'],
    '入力者のお名前': ['山田 太郎'],
    '利用者様との続柄': ['夫'],
    '説明を担当したスタッフ名': ['佐藤 一郎'],
    '確認事項チェック': ['重要事項説明書PDFを確認しました。, 説明動画を確認しました。'],
    '質問・気になる点': ['特になし']
  }
};

test('an answer sends the admin one short LINE with name, explainer and time only', () => {
  const { c, pushes } = setup();
  const result = c.handleConsentFormSubmit(EVENT);
  assert.equal(result.success, true);
  assert.equal(pushes.length, 1);
  assert.equal(pushes[0].to, vm.runInContext('ADMIN_LINE_USER_ID', c));
  assert.equal(pushes[0].text, '重要事項説明の同意：山田 花子 様（説明者 佐藤 一郎）12/19 18:06');
  assert.doesNotMatch(pushes[0].text, /山田 太郎|夫|特になし|PDF/);
});

test('missing answers fall back without empty parts', () => {
  const { c, pushes } = setup();
  c.handleConsentFormSubmit({ namedValues: {} });
  assert.equal(pushes[0].text, '重要事項説明の同意：（お名前未取得） 様 1/2 03:04');
});

test('a LINE failure is returned, not thrown', () => {
  const { c, pushes } = setup({ pushThrows: true });
  const result = c.handleConsentFormSubmit(EVENT);
  assert.equal(pushes.length, 1);
  assert.equal(result.success, false);
  assert.match(result.message, /LINE API error/);
});

test('trigger setup replaces only its own trigger and remembers the sheet', () => {
  const { c, triggers, deleted, props } = setup({ existing: ['handleConsentFormSubmit', 'handleUserQuestionnaireFormSubmit'] });
  const id = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const result = c.setupConsentFormNoticeTriggerCore_(id);
  assert.equal(result.success, true);
  assert.deepEqual(deleted, ['handleConsentFormSubmit']);
  assert.deepEqual(triggers, ['handleConsentFormSubmit']);
  assert.equal(props.CONSENT_FORM_RESPONSE_SPREADSHEET_ID, id);
});

test('trigger setup refuses the sheets other forms already use', () => {
  const { c, triggers } = setup();
  const userQ = vm.runInContext('USER_QUESTIONNAIRE_SPREADSHEET_ID', c);
  assert.equal(c.setupConsentFormNoticeTriggerCore_(userQ).success, false);
  assert.equal(triggers.length, 0);
});

test('spreadsheet URLs are reduced to the ID', () => {
  const { c } = setup();
  assert.equal(c.extractSpreadsheetIdFromText_('https://docs.google.com/spreadsheets/d/abcdefghijklmnopqrstuvwxyz/edit#gid=0'), 'abcdefghijklmnopqrstuvwxyz');
  assert.equal(c.extractSpreadsheetIdFromText_('not a url'), '');
});
