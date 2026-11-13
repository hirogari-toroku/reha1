const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function context() {
  const c = vm.createContext({ console });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../gas/コード.js'), 'utf8'), c);
  c.Utilities = { formatDate: (date, _tz, format) => {
    const pad = n => String(n).padStart(2, '0');
    const map = { yyyy: String(date.getFullYear()), MM: pad(date.getMonth() + 1), dd: pad(date.getDate()), M: String(date.getMonth() + 1), d: String(date.getDate()), H: String(date.getHours()), HH: pad(date.getHours()), mm: pad(date.getMinutes()) };
    return format.replace(/yyyy|MM|dd|M|d|HH|H|mm/g, t => map[t]);
  } };
  c.LockService = { getScriptLock: () => ({ tryLock: () => true, releaseLock: () => {} }) };
  c.getStaffName_ = () => '佐藤';
  c.saveLiffOperationLog_ = () => {};
  c.pushes = [];
  c.sendVisitConfirmationPushFromLiff_ = (...args) => c.pushes.push(args);
  c.bumpReadCache_ = () => {};
  return c;
}

function makeSheet(rows, columns) {
  return {
    rows,
    getLastRow: () => rows.length,
    getLastColumn: () => columns,
    getRange: (row, col, numRows = 1, numCols = 1) => ({
      getValues: () => Array.from({ length: numRows }, (_, i) =>
        Array.from({ length: numCols }, (_, j) => {
          const v = (rows[row - 1 + i] || [])[col - 1 + j];
          return v === undefined ? '' : v;
        })),
      setValues: values => {
        values.forEach((line, i) => line.forEach((v, j) => { rows[row - 1 + i][col - 1 + j] = v; }));
      },
      setValue: value => { rows[row - 1][col - 1] = value; }
    })
  };
}

const scheduleHeader = ['登録日時', 'スタッフ名', '利用者名', '訪問日', '', '', '', '', '状態', '更新日時', '更新内容'];
const resultHeader = ['日時', '種別', 'スタッフ名', '利用者名', '実施日', '時刻', '本文', 'LINEユーザーID'];
const registeredAt = new Date(2026, 10, 4, 18, 12);

function setup(scheduleStatus, resultRows) {
  const c = context();
  const scheduleSheet = makeSheet([
    scheduleHeader,
    [new Date(2026, 9, 29), '佐藤', '山田太郎', new Date(2026, 10, 24), '', '', '', '', scheduleStatus, registeredAt, '開始登録：11/24 18:12']
  ], 11);
  const resultSheet = makeSheet([resultHeader].concat(resultRows), 8);
  const ss = { getSheetByName: name => name === '訪問予定' ? scheduleSheet : (name === '訪問実績' ? resultSheet : null) };
  c.SpreadsheetApp = { getActiveSpreadsheet: () => ss };
  return { c, scheduleSheet, resultSheet };
}

test('a mistaken start is cancelled: the visit row becomes 開始取消 and the schedule returns to 予定', () => {
  const { c, scheduleSheet, resultSheet } = setup('訪問中', [
    [registeredAt, '開始', '佐藤', '山田太郎', '2026-11-24', '18:12', '', 'U1'],
    [registeredAt, '開始', '佐藤', '鈴木花子', '2026-11-24', '18:13', '', 'U1']
  ]);

  const result = c.cancelVisitStartFromLiff_('U1', '2');

  assert.equal(result.success, true);
  assert.equal(result.cancelledCount, 1);
  assert.equal(resultSheet.rows[1][1], '開始取消');
  assert.equal(resultSheet.rows[2][1], '開始', 'another user on the same day is untouched');
  assert.equal(scheduleSheet.rows[1][8], '予定');
  assert.match(scheduleSheet.rows[1][10], /^開始取消：11\/24/);
  assert.equal(c.pushes.length, 1);
  assert.match(c.pushes[0][6], /開始の実績を取り消しました/);
});

test('after the cancel the visit log no longer counts the start, so 終了 is blocked and 開始 can be pressed again', () => {
  const { c, resultSheet } = setup('訪問中', [
    [registeredAt, '開始', '佐藤', '山田太郎', '2026-11-24', '18:12', '', 'U1']
  ]);
  c.cancelVisitStartFromLiff_('U1', '2');

  const day = new Date(2026, 10, 24);
  const status = c.getVisitStatusForSchedule_(c.buildVisitStatusIndex_(resultSheet, '佐藤', '山田太郎', day), day, '佐藤', '山田太郎');
  assert.equal(status.hasStart, false);
  assert.equal(c.resolveLiffScheduleStatus_('予定', status), '予定');
  assert.equal(c.isRecentDuplicateVisit_(resultSheet, '佐藤', '山田太郎', '開始', '2026-11-24', '18:12', new Date()), false);
});

test('a visit that already has 終了 or a completed schedule cannot be cancelled from the staff screen', () => {
  const ended = setup('訪問中', [
    [registeredAt, '開始', '佐藤', '山田太郎', '2026-11-24', '18:12', '', 'U1'],
    [registeredAt, '終了', '佐藤', '山田太郎', '2026-11-24', '19:00', '', 'U1']
  ]);
  const result = ended.c.cancelVisitStartFromLiff_('U1', '2');
  assert.equal(result.success, false);
  assert.match(result.message, /終了も登録済み/);
  assert.equal(ended.resultSheet.rows[1][1], '開始');
  assert.equal(ended.scheduleSheet.rows[1][8], '訪問中');

  const done = setup('完了', []);
  const doneResult = done.c.cancelVisitStartFromLiff_('U1', '2');
  assert.equal(doneResult.success, false);
  assert.match(doneResult.message, /完了/);
});

test('nothing to cancel when the schedule is not started and no start is logged', () => {
  const { c, scheduleSheet } = setup('予定', []);
  const result = c.cancelVisitStartFromLiff_('U1', '2');
  assert.equal(result.success, false);
  assert.match(result.message, /取り消すものがありません/);
  assert.equal(scheduleSheet.rows[1][8], '予定');
});

test('a start pressed long before the visit day (a future schedule tapped by mistake) is still found', () => {
  const visitDay = new Date(Date.now() + 10 * 24 * 3600 * 1000);
  const pressedAt = new Date(Date.now() - 45 * 24 * 3600 * 1000);
  const older = Array.from({ length: 600 }, (_, i) => [new Date(pressedAt.getTime() - (601 - i) * 3600 * 1000), '終了', '佐藤', '別の人', '2026-01-01', '10:00', '', 'U1']);
  const { c, scheduleSheet, resultSheet } = setup('訪問中', older.concat([
    [pressedAt, '開始', '佐藤', '山田太郎', visitDay, '18:12', '', 'U1']
  ]));
  scheduleSheet.rows[1][3] = visitDay;

  const result = c.cancelVisitStartFromLiff_('U1', '2');

  assert.equal(result.success, true);
  assert.equal(result.cancelledCount, 1);
  assert.equal(resultSheet.rows[resultSheet.rows.length - 1][1], '開始取消');
});

test('another staff member cannot cancel the start', () => {
  const { c, resultSheet } = setup('訪問中', [
    [registeredAt, '開始', '佐藤', '山田太郎', '2026-11-24', '18:12', '', 'U1']
  ]);
  c.getStaffName_ = () => '田中';
  const result = c.cancelVisitStartFromLiff_('U2', '2');
  assert.equal(result.success, false);
  assert.equal(resultSheet.rows[1][1], '開始');
});

test('the LIFF screen offers the undo button only while 訪問中 and routes it to cancelVisitStart', () => {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  assert.match(html, /if \(displayStatus === "訪問中"\) \{\s*const undo = document\.createElement\("div"\);/);
  assert.match(html, /action: "cancelVisitStart"/);
  const src = fs.readFileSync(path.join(__dirname, '../gas/コード.js'), 'utf8');
  assert.match(src, /if \(action === "cancelVisitStart"\)/);
});
