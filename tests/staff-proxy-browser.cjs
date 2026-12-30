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
      const guide = { success: true, guideText: '初回：6,000円\nお振込先：見本の案内' };
      await page.route('https://script.google.com/**', async r => {
        const data = r.request().postDataJSON();
        calls.push(data);
        const reply = {
          logRegisterLiffLogin: { success: true, registered: 'staff', message: '' },
          commonInit: { success: true, staffName: 'テスト', users: [], schedules: [] },
          getAdminDashboard: { success: false, message: '' },
          staffPaymentGuide: guide
        }[data.action] || { success: true };
        await r.fulfill({ contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify(reply) });
      });
      await page.goto('https://hirogari-toroku.github.io/reha1/' + (mode === 'staff' ? '' : '?mode=' + mode));
      if (mode !== 'register') await page.getByRole('button', { name: '新しい利用者の代理入力・料金の案内' }).click();
      await page.getByText('見本の案内').waitFor();
      assert.equal(await page.locator('#proxyBack').isVisible(), mode !== 'register');

      // 3項目だけの入力欄は出さず、通常の利用申請フォームを開く。
      assert.equal(await page.locator('#proxyPanel input, #proxyPanel textarea, #proxyPanel select').count(), 0);
      assert.deepEqual(opened, []);
      if (shotDir) await page.screenshot({ path: path.join(shotDir, 'proxy-' + mode + '.png'), fullPage: true });
      await page.click('#proxyOpenForm');
      assert.equal(opened.length, 1);
      assert.match(opened[0], /1FAIpQLSfxwcL2rCPAbkbmtPhxhzFdWBQeUyRh690JLXXmbUYZ3kDNnQ/);
      assert.equal(calls.some(call => call.action === 'staffRegisterUser'), false);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      if (mode !== 'register') {
        await page.click('#proxyBack');
        assert.equal(await page.locator(mode === 'staff' ? '#manageForm' : '#adminForm').isVisible(), true);
        assert.equal(await page.locator('#proxyPanel').isVisible(), false);
      }
      assert.deepEqual(errors, []);
      await page.close();
    }
    console.log('Staff proxy registration checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
