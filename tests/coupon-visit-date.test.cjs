const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

// 回数券の利用回数は、登録した日（受信日時）ではなく訪問した日（日付列）で数える。
function context() {
  const c = vm.createContext({ console: { error() {} } });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../gas/コード.js'), 'utf8'), c);
  const pad = n => String(n).padStart(2, '0');
  c.Utilities = {
    formatDate(date, _tz, pattern) {
      const ymd = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
      if (pattern === 'yyyy-MM') return ymd.slice(0, 7);
      if (pattern === 'yyyy/MM/dd') return ymd.replace(/-/g, '/');
      return ymd;
    }
  };
  return c;
}

const header = ['受信日時', '種別', 'スタッフ名', '利用者名', '日付', '時刻'];
const sheet = rows => ({ getDataRange: () => ({ getValues: () => [header, ...rows] }) });
const d = (m, day, h = 12) => new Date(2026, m - 1, day, h);
// vmコンテキストのオブジェクトはプロトタイプが異なるので、素のオブジェクトにして比べる。
const plain = value => JSON.parse(JSON.stringify(value));

test('two visits registered on the same day count as two visits', () => {
  const c = context();
  const map = c.getUserUsageMap_(sheet([
    [d(11, 21), '終了', 'S', 'A', d(11, 14), '12:00'],
    [d(11, 21), '終了', 'S', 'A', d(11, 21), '12:00']
  ]), {});
  assert.equal(map.A.total, 2);
  assert.deepEqual(plain(map.A.monthly), { '2026-11': 2 });
});

test('a visit registered next month belongs to the month it happened', () => {
  const c = context();
  const map = c.getUserUsageMap_(sheet([
    [d(11, 2), '終了', 'S', 'A', '10/30', '12:00']
  ]), {});
  assert.deepEqual(plain(map.A.monthly), { '2026-10': 1 });
  const events = c.getCouponUsageEventsByUser_(sheet([[d(11, 2), '終了', 'S', 'A', '10/30', '12:00']]));
  assert.equal(events.A[0].date.getMonth(), 9);
  assert.equal(events.A[0].date.getDate(), 30);
});

test('a visit ended twice on the same day still counts once, and no visit date falls back to the registration date', () => {
  const c = context();
  const map = c.getUserUsageMap_(sheet([
    [d(8, 7, 19), '終了', 'S', 'A', d(8, 7), '19:17'],
    [d(8, 7, 19), '終了', 'S', 'A', d(8, 7), '19:17'],
    [d(9, 1), '終了', 'S', 'A', '', ''],
    [d(9, 3), '開始', 'S', 'A', d(9, 3), '18:00']
  ]), {});
  assert.equal(map.A.total, 2);
  assert.deepEqual(plain(map.A.monthly), { '2026-08': 1, '2026-09': 1 });
});

test('the baseline is compared with the visit date', () => {
  const c = context();
  const baselineMap = { A: { baselineDate: '2026/08/22', baselineBalance: 0 } };
  const map = c.getUserUsageMap_(sheet([
    [d(8, 22), '終了', 'S', 'A', d(8, 22), '12:00'],
    [d(8, 25), '終了', 'S', 'A', d(8, 20), '12:00'],
    [d(8, 25), '終了', 'S', 'A', d(8, 23), '12:00']
  ]), baselineMap);
  assert.equal(map.A.total, 1);
});
