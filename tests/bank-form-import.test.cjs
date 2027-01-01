const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

// 口座登録フォームの回答1件が、スタッフマスタへ自動で入ることを確かめる（すべて架空のデータ）。
const FORM = ['タイムスタンプ', '姓（漢字）', '名（漢字）', '銀行名', '銀行コード', '支店名', '支店番号', '預金種目', '口座番号', 'マイナンバー（12桁）'];
const MASTER = ['スタッフ名', 'LINE表示名', 'LINEユーザーID', 'LIFF用LINEユーザーID', 'カレンダーID', '銀行コード', '支店番号', '預金種目', '口座番号', '受取人名', 'スタッフフォルダID', '住所', 'スタッフID', '振込先登録状況', '姓フリガナ', '名フリガナ', '銀行名', '支店名'];
const answer = (sei, mei, over = {}) => Object.values(Object.assign({ t: '2026/12/27 9:00:00', sei, mei, bank: '架空銀行', code: '9999', branch: '本店', no: '001', type: '普通', acc: '7654321', my: '' }, over));
const staff = (name, over = {}) => MASTER.map(h => Object.assign({ 'スタッフ名': name, '振込先登録状況': '未登録', '姓フリガナ': 'テスト', '名フリガナ': 'イチロウ' }, over)[h] || '');

function sheetOf(rows, id) {
  const sheet = {
    rows, getSheetId: () => id, getName: () => 'シート', getParent: () => ({ getName: () => '回答' }),
    getLastRow: () => rows.length, getLastColumn: () => rows[0].length, getMaxColumns: () => rows[0].length,
    getDataRange: () => sheet.getRange(1, 1, rows.length, rows[0].length),
    getRange: (r, c, h = 1, w = 1) => ({
      getValues: () => rows.slice(r - 1, r - 1 + h).map(row => row.slice(c - 1, c - 1 + w)),
      getValue: () => rows[r - 1][c - 1],
      setValue: v => { rows[r - 1][c - 1] = v; },
      setValues: vs => vs.forEach((line, y) => { if (!rows[r - 1 + y]) rows[r - 1 + y] = []; line.forEach((v, x) => { rows[r - 1 + y][c - 1 + x] = v; }); }),
      setNumberFormat() { return this; }, getRow: () => r, getSheet: () => sheet
    })
  };
  return sheet;
}

function setup(answers, staffs, options = {}) {
  const errors = [];
  const c = vm.createContext({ console: { log() {}, error: m => errors.push(String(m)) } });
  const dir = path.join(__dirname, '../gas');
  fs.readdirSync(dir).filter(n => n.endsWith('.js')).forEach(n => vm.runInContext(fs.readFileSync(path.join(dir, n), 'utf8'), c));
  const form = sheetOf([FORM.slice(), ...answers], vm.runInContext('STAFF_BANK_QUESTIONNAIRE_SHEET_ID', c));
  const master = sheetOf([MASTER.slice(), ...staffs], 1);
  const numbers = sheetOf([['スタッフID', 'スタッフ名', 'マイナンバー', '登録日時', '備考'], ...(options.numbers || [])], 2);
  const formId = vm.runInContext('STAFF_BANK_QUESTIONNAIRE_SPREADSHEET_ID', c);
  const main = { getSheetByName: n => n === vm.runInContext('STAFF_SHEET_NAME', c) ? master : n === 'マイナンバー' ? numbers : null };
  c.SpreadsheetApp = { openById: id => id === formId ? { getSheets: () => [form], getName: () => '回答' } : main, flush() {} };
  let released = 0;
  c.LockService = { getScriptLock: () => ({ tryLock: () => !options.busy, releaseLock: () => { released++; } }) };
  const pushes = [];
  c.sendTeamNotice_ = (_ss, text) => { pushes.push(text); if (options.pushThrows) throw new Error('LINE'); return { success: true }; };
  const triggers = [], deleted = [];
  c.ScriptApp = {
    getProjectTriggers: () => (options.existing || []).map(h => ({ getHandlerFunction: () => h })),
    deleteTrigger: t => deleted.push(t.getHandlerFunction()),
    newTrigger: h => ({ forSpreadsheet: () => ({ onFormSubmit: () => ({ create: () => triggers.push(h) }) }) })
  };
  const submit = row => c.handleStaffBankFormSubmit({
    range: form.getRange(row, 1),
    namedValues: Object.fromEntries(FORM.map((h, i) => [h, [form.rows[row - 1][i]]]))
  });
  const cell = (row, h) => master.rows[row - 1][MASTER.indexOf(h)];
  return { c, submit, cell, numbers, pushes, errors, triggers, deleted, released: () => released };
}

test('a complete answer is written to the staff master and reported without bank details', () => {
  const s = setup([answer('試験', '一郎')], [staff('試験一郎')]);
  const result = s.submit(2);
  assert.equal(result.status, '登録済');
  assert.equal(s.cell(2, '口座番号'), '7654321');
  assert.equal(s.cell(2, '銀行コード'), '9999');
  assert.ok(s.cell(2, '受取人名'));
  assert.equal(s.cell(2, '振込先登録状況'), '登録済');
  assert.equal(s.pushes.length, 1);
  assert.match(s.pushes[0], /試験一郎/);
  assert.doesNotMatch(s.pushes[0] + s.errors.join(), /7654321|9999|001|架空銀行|本店/);
  assert.equal(s.released(), 1);
});

test('blank codes are named in the notice and leave the status at 要確認', () => {
  const s = setup([answer('試験', '一郎', { code: '', no: '' })], [staff('試験一郎')]);
  assert.equal(s.submit(2).status, '要確認');
  assert.equal(s.cell(2, '振込先登録状況'), '要確認');
  assert.match(s.pushes[0], /足りない項目：銀行コード、支店番号/);
});

test('only the submitted row is imported, so older answers do not disturb corrected accounts', () => {
  const fixed = { '銀行コード': '9999', '支店番号': '001', '預金種目': '1', '口座番号': '1111111', '受取人名': 'ﾃｽﾄ', '振込先登録状況': '登録済' };
  const s = setup([answer('試験', '二郎'), answer('試験', '一郎')], [staff('試験二郎', fixed), staff('試験一郎')]);
  assert.equal(s.submit(3).status, '登録済');
  assert.equal(s.cell(2, '振込先登録状況'), '登録済');
  assert.equal(s.cell(2, '口座番号'), '1111111');
});

test('a different account never overwrites the registered one', () => {
  const s = setup([answer('試験', '一郎')], [staff('試験一郎', { '銀行コード': '9999', '支店番号': '001', '預金種目': '1', '口座番号': '1111111', '振込先登録状況': '登録済' })]);
  assert.equal(s.submit(2).success, false);
  assert.equal(s.cell(2, '口座番号'), '1111111');
  assert.equal(s.cell(2, '振込先登録状況'), '要確認');
  assert.match(s.pushes[0], /上書きしていません/);
});

test('an unknown name, a busy lock and a missing row are reported, not lost', () => {
  const unknown = setup([answer('別', '人')], [staff('試験一郎')]);
  assert.equal(unknown.submit(2).status, '氏名不一致');
  assert.match(unknown.pushes[0], /同じ氏名がない/);
  const busy = setup([answer('試験', '一郎')], [staff('試験一郎')], { busy: true });
  assert.equal(busy.submit(2).status, '失敗');
  assert.equal(busy.cell(2, '口座番号'), '');
  assert.equal(busy.released(), 0);
  assert.match(busy.pushes[0], /失敗しました/);
  const empty = setup([answer('試験', '一郎')], [staff('試験一郎')]);
  assert.equal(empty.c.handleStaffBankFormSubmit(undefined).status, '失敗');
});

test('a LINE failure does not undo the import', () => {
  const s = setup([answer('試験', '一郎')], [staff('試験一郎')], { pushThrows: true });
  const result = s.submit(2);
  assert.equal(result.status, '登録済');
  assert.equal(result.notice.success, false);
});

test('the manual menu import still reads every row', () => {
  const s = setup([answer('試験', '一郎'), answer('試験', '二郎')], [staff('試験一郎'), staff('試験二郎')]);
  const result = s.c.importStaffBankQuestionnaireToStaffMasterNoUi();
  assert.equal(result.updatedCount, 2);
  assert.equal(s.cell(3, '振込先登録状況'), '登録済');
});

test('trigger setup replaces only its own trigger', () => {
  const s = setup([], [], { existing: ['handleStaffBankFormSubmit', 'handleConsentFormSubmit'] });
  assert.equal(s.c.setupStaffBankFormTriggerCore_().success, true);
  assert.deepEqual(s.deleted, ['handleStaffBankFormSubmit']);
  assert.deepEqual(s.triggers, ['handleStaffBankFormSubmit']);
});

test('the my number goes to its own sheet and never into the notice or the log', () => {
  const s = setup([answer('試験', '一郎', { my: '０1234567 8901' })], [staff('試験一郎', { 'スタッフID': 'S900' })]);
  assert.equal(s.submit(2).myNumber, '登録済');
  assert.deepEqual(Array.from(s.numbers.rows[1]).slice(0, 3), ['S900', '試験一郎', '012345678901']);
  assert.match(s.pushes[0], /マイナンバー：登録済/);
  assert.doesNotMatch(s.pushes[0] + s.errors.join(), /2345678/);
});

test('a prepared row is filled in, and a registered number is never overwritten', () => {
  const row = n => [['S900', '試験一郎', n, '', '']];
  const go = (n, my) => { const s = setup([answer('試験', '一郎', { my })], [staff('試験一郎', { 'スタッフID': 'S900' })], { numbers: row(n) }); return [s.submit(2).myNumber, s]; };
  const [filled, a] = go('', '123456789012');
  assert.equal(filled, '登録済');
  assert.equal(a.numbers.rows.length, 2);
  assert.equal(a.numbers.rows[1][2], '123456789012');
  assert.equal(go(12345678901, '012345678901')[0], '登録済');
  const [differs, b] = go('123456789012', '999999999999');
  assert.match(differs, /相違/);
  assert.equal(b.numbers.rows[1][2], '123456789012');
});

test('blank, short and unknown-name numbers are reported and not saved', () => {
  const run = (sei, my) => { const s = setup([answer(sei, '一郎', { my })], [staff('試験一郎')]); const r = s.submit(2).myNumber; assert.equal(s.numbers.rows.length, 1); return r; };
  assert.equal(run('試験', ''), '未記入');
  assert.match(run('試験', '12345'), /12桁ではない/);
  assert.match(run('別', '123456789012'), /氏名不一致/);
});

test('the backup copy loses only the my number sheet', () => {
  const s = setup([], []);
  const deleted = [];
  s.c.SpreadsheetApp = { openById: () => ({ getSheetByName: n => ({ n }), deleteSheet: x => deleted.push(x.n) }) };
  s.c.removeMyNumberFromCopy_('copy');
  assert.deepEqual(deleted, ['マイナンバー']);
});
