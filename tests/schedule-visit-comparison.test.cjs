const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function load() {
  const c = vm.createContext({ console: { error() {}, log() {} } });
  for (const name of ['コード.js', 'Maintenance.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../gas', name), 'utf8'), c);
  }
  return c;
}

const item = (date, extra) => Object.assign(
  { date, planned: true, startTimes: [], endTimes: [], otherVisitTypes: [] }, extra);

test('a planned visit is 未実施 only after its day has passed', () => {
  const c = load();
  const now = new Date(2026, 11, 23, 15, 0);
  assert.equal(c.getScheduleVisitStatus_(item(new Date(2026, 11, 25)), now), '予定');
  assert.equal(c.getScheduleVisitStatus_(item(new Date(2027, 0, 7)), now), '予定');
  assert.equal(c.getScheduleVisitStatus_(item(new Date(2026, 11, 23)), now), '予定', 'today is not overdue yet');
  assert.equal(c.getScheduleVisitStatus_(item(new Date(2026, 11, 22)), now), '未実施');
  const done = { startTimes: ['19:10'], endTimes: ['20:44'] };
  assert.equal(c.getScheduleVisitStatus_(item(new Date(2026, 11, 4), done), now), 'OK');
  assert.equal(c.getScheduleVisitStatus_(item(new Date(2026, 11, 23), done), now), 'OK');
  assert.equal(c.getScheduleVisitStatus_(item(new Date(2026, 11, 23), Object.assign({}, done, { planned: false })), now), '予定外');
  assert.equal(c.getScheduleVisitStatus_(item(new Date(2026, 11, 23), { startTimes: ['19:10'] }), now), '不完全');
});

function setupBackup(options) {
  const c = load();
  const calls = [];
  c.Utilities = { formatDate: () => 'stamp' };
  c.SpreadsheetApp = { openById: () => ({}) };
  c.backupFolder_ = () => ({});
  c.removeOldBackups_ = () => 0;
  c.removeMyNumberFromCopy_ = id => { assert.equal(id, 'copy'); calls.push('strip'); };
  c.saveLiffOperationLog_ = () => {};
  c.notifyAdminMaintenance_ = () => calls.push('notify');
  c.DriveApp = { getFileById: () => ({ makeCopy: () => {
    calls.push('backup');
    if (options.backupFails) throw new Error('copy failed');
    return { getId: () => 'copy' };
  } }) };
  c.updateScheduleVisitComparisonCore_ = () => {
    calls.push('comparison');
    if (options.comparisonFails) throw new Error('sheet failed');
    return { success: true };
  };
  return { c, calls };
}

test('the daily backup refreshes the comparison sheet afterwards', () => {
  const s = setupBackup({});
  assert.equal(s.c.runDailyBackup().success, true);
  assert.deepEqual(s.calls, ['backup', 'strip', 'comparison']);
});

test('a failed refresh does not affect the backup, and a failed backup does not stop the refresh', () => {
  const a = setupBackup({ comparisonFails: true });
  assert.equal(a.c.runDailyBackup().success, true);
  assert.deepEqual(a.calls, ['backup', 'strip', 'comparison']);

  const b = setupBackup({ backupFails: true });
  assert.equal(b.c.runDailyBackup().success, false);
  assert.deepEqual(b.calls, ['backup', 'notify', 'comparison']);
});
