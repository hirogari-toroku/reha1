const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

// 利用申請フォームの回答後に、管理者のLINEへ「氏名だけ」の通知が届くことを確かめる。
// 取込本体（利用者マスタ取込など）は差し替えて、通知と記録の順序・内容だけを見る。
function setup(options = {}) {
  const c = vm.createContext({ console });
  for (const f of ['コード.js', 'GroupChat.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../gas', f), 'utf8'), c);
  }
  const ss = { getSheetByName: () => null };
  c.SpreadsheetApp = { getActiveSpreadsheet: () => ss, openById: () => ss, flush() {} };
  const logs = [];
  const pushes = [];
  c.importUserQuestionnaireToUserMasterCore_ = () => {
    if (options.importFails) throw new Error('取込に失敗しました');
    if (options.importRefused) return { success: false, message: '回答シートを開けません' };
    return { success: true, message: '利用者マスタ取込：1件' };
  };
  c.ensureLineUserDirectorySheet_ = () => ({});
  c.updateLineUserDirectoryLinksWithoutAlert_ = () => {};
  c.applyLineUserDirectoryToMastersCore_ = () => ({ message: 'LINE情報反映：0件' });
  c.setupMasterIdColumnsCore_ = () => ({ message: 'ID設定：変更なし' });
  const displayCalls = [];
  if (!options.realDisplay) {
    c.updateLiffDisplayMaster = (...args) => {
      displayCalls.push(args);
      if (options.displayFails) throw new Error('表示用マスタの更新に失敗しました');
    };
  }
  c.appendUserRegistrationLog_ = (_ss, row) => { logs.push(row); };
  c.sendPushMessage_ = (_ss, to, name, text) => {
    pushes.push({ to, name, text });
    if (options.pushThrows) throw new Error('LINE API error');
    return { success: true };
  };
  return { c, logs, pushes, ss, displayCalls };
}

const EVENT = {
  namedValues: {
    'タイムスタンプ': ['2026/12/04 10:00:00'],
    '氏名': ['山田 花子'],
    '住所': ['東京都○○区1-2-3'],
    '電話番号': ['090-0000-0000'],
    '病名もしくは症状': ['脳梗塞後遺症']
  }
};

test('a form answer sends the admin one LINE with the name only, after the log row is written', () => {
  const { c, logs, pushes } = setup();
  const result = c.runUserQuestionnaireAutoImportCore_(EVENT);
  assert.equal(result.success, true);
  assert.equal(logs.length, 1);
  assert.equal(pushes.length, 1);
  assert.equal(pushes[0].to, vm.runInContext('ADMIN_LINE_USER_ID', c));
  assert.match(pushes[0].text, /^【新規の利用申請】\n/);
  assert.match(pushes[0].text, /氏名：山田 花子/);
  assert.match(pushes[0].text, /自動処理：完了/);
  assert.doesNotMatch(pushes[0].text, /東京都|090-|脳梗塞/);
  assert.equal(result.noticeResult.success, true);
});

test('when the import fails the admin is still told, and the message says it failed', () => {
  const { c, logs, pushes } = setup({ importFails: true });
  const result = c.runUserQuestionnaireAutoImportCore_(EVENT);
  assert.equal(result.success, false);
  assert.equal(logs[0].status, '失敗');
  assert.equal(pushes.length, 1);
  assert.match(pushes[0].text, /自動処理：失敗/);
  assert.match(pushes[0].text, /利用者登録処理ログ/);
});

test('a LINE failure does not break the import result or the log', () => {
  const { c, logs, pushes } = setup({ pushThrows: true });
  const result = c.runUserQuestionnaireAutoImportCore_(EVENT);
  assert.equal(result.success, true);
  assert.equal(logs.length, 1);
  assert.equal(pushes.length, 1);
  assert.equal(result.noticeResult.success, false);
  assert.match(result.noticeResult.message, /LINE API error/);
});

test('a missing name is sent as 氏名未取得 instead of an empty line', () => {
  const { c, pushes } = setup();
  c.runUserQuestionnaireAutoImportCore_({ namedValues: {} });
  assert.match(pushes[0].text, /氏名：（氏名未取得）/);
});

test('the display master is refreshed on the main spreadsheet, not on the form answer sheet', () => {
  const { c, ss, displayCalls } = setup();
  c.runUserQuestionnaireAutoImportCore_(EVENT);
  assert.equal(displayCalls.length, 1);
  assert.equal(displayCalls[0][0], true);
  assert.equal(displayCalls[0][1], ss);
});

// フォーム送信トリガーの状況：開いているシートは回答シートで、getUi は使えない。
test('updateLiffDisplayMaster reads the given spreadsheet and never opens a dialog when suppressed', () => {
  const { c } = setup({ realDisplay: true });
  const asked = [];
  const main = { getSheetByName: name => { asked.push(name); return null; } };
  c.SpreadsheetApp = {
    getActiveSpreadsheet: () => { throw new Error('回答シートを見ています'); },
    getUi: () => { throw new Error('Cannot call SpreadsheetApp.getUi() from this context.'); }
  };
  assert.throws(() => c.updateLiffDisplayMaster(true, main), /LIFF表示用マスタの更新：スタッフマスタ/);
  assert.ok(asked.length > 0);
});

test('when only a later step fails, the message says the user is already imported', () => {
  const { c, logs, pushes } = setup({ displayFails: true });
  c.runUserQuestionnaireAutoImportCore_(EVENT);
  assert.equal(logs[0].status, '失敗');
  assert.match(pushes[0].text, /自動処理：一部失敗（利用者マスタへは取込済み/);
  assert.match(pushes[0].text, /利用者登録処理ログ/);
});

test('an import that returns success:false is reported as a failure, not as done', () => {
  const { c, logs, pushes } = setup({ importRefused: true });
  c.runUserQuestionnaireAutoImportCore_(EVENT);
  assert.equal(logs[0].status, '失敗');
  assert.equal(logs[0].errorMessage, '回答シートを開けません');
  assert.match(pushes[0].text, /自動処理：失敗（利用者マスタへの取込を確認できません）/);
});
