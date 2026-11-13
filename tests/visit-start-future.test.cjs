const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function makeSheet(initialRows) {
  const rows = initialRows.map(r => r.slice());
  return {
    rows,
    getLastRow: () => rows.length,
    getLastColumn: () => rows.reduce((max, r) => Math.max(max, r.length), 0),
    getRange: (row, col, numRows = 1, numCols = 1) => ({
      getValue: () => (rows[row - 1] || [])[col - 1],
      getValues: () => Array.from({ length: numRows }, (_, i) =>
        Array.from({ length: numCols }, (_, j) => {
          const v = (rows[row - 1 + i] || [])[col - 1 + j];
          return v === undefined ? '' : v;
        })),
      setValue: value => { rows[row - 1] = rows[row - 1] || []; rows[row - 1][col - 1] = value; },
      setValues: values => {
        values.forEach((line, i) => {
          rows[row - 1 + i] = rows[row - 1 + i] || [];
          line.forEach((value, j) => { rows[row - 1 + i][col - 1 + j] = value; });
        });
      }
    }),
    appendRow: row => rows.push(row.slice()),
    getDataRange: () => ({ getValues: () => rows })
  };
}

function context() {
  const c = vm.createContext({ console: { error() {} } });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../gas/コード.js'), 'utf8'), c);
  c.LockService = { getScriptLock: () => ({ tryLock: () => true, releaseLock: () => {} }) };
  c.Utilities = {
    formatDate: (date, _tz, format) => {
      const pad = n => String(n).padStart(2, '0');
      const map = {
        yyyy: String(date.getFullYear()), MM: pad(date.getMonth() + 1), M: String(date.getMonth() + 1),
        dd: pad(date.getDate()), d: String(date.getDate()),
        HH: pad(date.getHours()), H: String(date.getHours()), mm: pad(date.getMinutes())
      };
      return format.replace(/yyyy|MM|M|dd|d|HH|H|mm/g, token => map[token]);
    }
  };
  c.getStaffName_ = () => 'S';
  c.resolveUserName_ = () => 'A';
  c.isAmbiguousUserName_ = () => false;
  c.isRegisteredStaffUser_ = () => true;
  c.sendVisitConfirmationPushFromLiff_ = () => {};
  c.refreshCouponAfterVisit_ = () => ({ warning: '' });
  c.couponNoticeOnVisitStart_ = () => '';
  c.saveLiffOperationLog_ = () => {};
  c.saveLineMessageLog_ = () => {};
  c.bumpReadCache_ = () => {};
  return c;
}

const ymd = date => date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
const daysFromNow = n => { const d = new Date(); d.setDate(d.getDate() + n); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };

function setup(visitDay) {
  const c = context();
  const scheduleSheet = makeSheet([
    ['登録日時', 'スタッフ名', '利用者名', '訪問日', '', '', '', '', '状態', '更新日時', '更新内容'],
    [new Date(), 'S', 'A', visitDay, '', '', '', '', '予定', '', '']
  ]);
  const resultSheet = makeSheet([['日時', '種別', 'スタッフ名', '利用者名', '実施日', '時刻', '本文', 'LINEユーザーID']]);
  c.SpreadsheetApp = { getActiveSpreadsheet: () => ({ getSheetByName: name => name === '訪問実績' ? resultSheet : (name === '訪問予定' ? scheduleSheet : null) }) };
  return { c, scheduleSheet, resultSheet };
}

test('isFutureVisitDate_ is true only for dates after today', () => {
  const c = context();
  const now = new Date(2026, 10, 13, 10, 0);
  assert.equal(c.isFutureVisitDate_('2026-11-14', now), true);
  assert.equal(c.isFutureVisitDate_('2026-11-13', now), false);
  assert.equal(c.isFutureVisitDate_('2026-11-12', now), false);
  assert.equal(c.isFutureVisitDate_('11/24', now), true);
  assert.equal(c.isFutureVisitDate_('', now), false, 'no date means today');
});

test('開始 for a future schedule is refused and nothing is written', () => {
  const tomorrow = daysFromNow(1);
  const { c, scheduleSheet, resultSheet } = setup(tomorrow);

  const result = c.recordVisitFromLiff_('id', 'A', '開始', ymd(tomorrow), '18:12', '2');

  assert.equal(result.success, false);
  assert.match(result.message, /予定日より前に開始は登録できません/);
  assert.equal(resultSheet.rows.length, 1);
  assert.equal(scheduleSheet.rows[1][8], '予定');
});

test('開始 for today and for a past schedule is still accepted', () => {
  const today = daysFromNow(0);
  const todayCase = setup(today);
  const todayResult = todayCase.c.recordVisitFromLiff_('id', 'A', '開始', ymd(today), '10:00', '2');
  assert.equal(todayResult.success, true, todayResult.message);
  assert.equal(todayCase.resultSheet.rows[1][1], '開始');
  assert.equal(todayCase.scheduleSheet.rows[1][8], '訪問中');

  const yesterday = daysFromNow(-1);
  const pastCase = setup(yesterday);
  const pastResult = pastCase.c.recordVisitFromLiff_('id', 'A', '開始', ymd(yesterday), '10:00', '2');
  assert.equal(pastResult.success, true, pastResult.message);
});

test('the staff screen disables 開始 for future schedules and says when it opens', () => {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  assert.match(html, /const isFutureSchedule = !!item\.visitDateValue && item\.visitDateValue > todayDateValue\(\);/);
  assert.match(html, /startButton\.disabled = scheduleActionSubmitting \|\| scheduleLocked \|\| isFutureSchedule;/);
  assert.match(html, /「開始」は訪問する当日から押せます。/);
});
