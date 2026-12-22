const { chromium } = require('playwright');
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const shotDir = process.env.SHOT_DIR;
(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  try {
    // register: スタッフが公式LINEの「新規利用登録」から開いた場合。staff: ふだんの予定画面から開いた場合。
    for (const mode of ['register', 'staff', 'admin']) {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      const calls = [], opened = [], errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.exposeFunction('recordOpen', url => opened.push(url));
      await page.route('https://hirogari-toroku.github.io/**', r => r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8') }));
      await page.route('https://static.line-scdn.net/**', r => r.fulfill({ contentType: 'application/javascript', body: `window.liff={init:async()=>{},isLoggedIn:()=>true,getAccessToken:()=>'dummy',getProfile:async()=>({userId:'U${'1'.repeat(32)}',displayName:'テスト'}),isInClient:()=>true,openWindow:({url})=>window.recordOpen(url)};` }));
      const guide = { success: true, accountReady: true, guideText: '初回：6,000円\nお振込先：見本銀行 本店' };
      let failOnce = mode === 'register';
      await page.route('https://script.google.com/**', async r => {
        const data = r.request().postDataJSON();
        calls.push(data);
        if (data.action === 'staffRegisterUser' && failOnce) { failOnce = false; return r.abort(); }
        const reply = {
          logRegisterLiffLogin: { success: true, registered: 'staff', message: '' },
          commonInit: { success: true, staffName: 'テスト', users: [], schedules: [] },
          getAdminDashboard: { success: false, message: '' },
          staffPaymentGuide: guide,
          staffRegisterUser: Object.assign({}, guide, { message: '登録しました。' })
        }[data.action] || { success: true };
        await r.fulfill({ contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify(reply) });
      });
      await page.goto('https://hirogari-toroku.github.io/reha1/' + (mode === 'staff' ? '' : '?mode=' + mode));
      if (mode !== 'register') await page.getByRole('button', { name: '新しい利用者の代理登録・料金の案内' }).click();
      await page.getByText('見本銀行 本店').waitFor();
      assert.equal(await page.locator('#proxyBack').isVisible(), mode !== 'register');

      await page.click('#proxySubmit');
      await page.getByText('すべて入力してください').waitFor();
      await page.fill('#proxyUserName', '鈴木 花子');
      await page.fill('#proxyAddress', '見本市見本町1-2-3');
      await page.selectOption('#proxyBirthYear', { label: '1945（昭和20）' });
      await page.selectOption('#proxyBirthMonth', '03');
      await page.selectOption('#proxyBirthDay', '09');
      if (shotDir) await page.screenshot({ path: path.join(shotDir, 'proxy-' + mode + '.png'), fullPage: true });
      await page.click('#proxySubmit');
      if (mode === 'register') {
        await page.getByText('通信の返答を確認できません').waitFor();
        assert.equal(await page.inputValue('#proxyUserName'), '鈴木 花子');
        await page.click('#proxySubmit');
      }
      await page.getByText('登録しました。').waitFor();
      const sent = calls.filter(call => call.action === 'staffRegisterUser').pop();
      assert.deepEqual(sent, { action: 'staffRegisterUser', accessToken: 'dummy', userName: '鈴木 花子', address: '見本市見本町1-2-3', birthDate: '1945-03-09' });
      assert.equal(await page.inputValue('#proxyUserName'), '');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      if (mode !== 'register') {
        await page.click('#proxyBack');
        assert.equal(await page.locator(mode === 'staff' ? '#manageForm' : '#adminForm').isVisible(), true);
        assert.equal(await page.locator('#proxyPanel').isVisible(), false);
      }
      assert.deepEqual(opened, []); assert.deepEqual(errors, []);
      await page.close();
    }
    console.log('Staff proxy registration checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
