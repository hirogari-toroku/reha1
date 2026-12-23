const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function openMenu() {
  const gasDir = path.join(__dirname, '../gas');
  const added = [];
  const makeMenu = name => {
    const menu = { name, items: [], subMenus: [] };
    menu.addItem = (label, fn) => { menu.items.push({ label, fn }); return menu; };
    menu.addSeparator = () => menu;
    menu.addSubMenu = sub => { menu.subMenus.push(sub); return menu; };
    menu.addToUi = () => { added.push(menu); };
    return menu;
  };
  const c = vm.createContext({ console, SpreadsheetApp: { getUi: () => ({ createMenu: makeMenu }) } });
  fs.readdirSync(gasDir).filter(name => name.endsWith('.js')).forEach(name => {
    vm.runInContext(fs.readFileSync(path.join(gasDir, name), 'utf8'), c);
  });
  c.onOpen();
  return { c, added };
}

test('the spreadsheet menu shows the everyday items first and keeps every action', () => {
  const { c, added } = openMenu();
  assert.equal(added.length, 1);
  const [menu] = added;
  assert.equal(menu.items.length, 7);
  assert.deepEqual(menu.subMenus.map(sub => sub.name), ['困ったとき・個別の処理', '初期設定（普段は使わない）']);

  const all = menu.items.concat(...menu.subMenus.map(sub => sub.items));
  assert.equal(all.length, 27);
  assert.equal(new Set(all.map(item => item.fn)).size, 27, 'no action is listed twice');
  all.forEach(item => {
    assert.equal(typeof vm.runInContext('typeof ' + item.fn + ' === "function" ? ' + item.fn + ' : null', c), 'function', item.label);
  });
});
