const assert = require('node:assert/strict');
const {chromium} = require('playwright');

(async () => {
  const browser = await chromium.launch({headless:true, executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium', args:['--no-sandbox','--disable-gpu','--disable-dev-shm-usage']});
  const page = await browser.newPage({viewport:{width:390,height:844}, deviceScaleFactor:1});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  await page.goto('http://127.0.0.1:40469/okr/', {waitUntil:'domcontentloaded'});
  assert.equal(await page.locator('.shell').evaluate(node => getComputedStyle(node).display), 'block');
  assert.equal(await page.locator('.rail').evaluate(node => getComputedStyle(node).position), 'fixed');
  await page.locator('[data-act="add-goal"]').first().click();
  await page.locator('.bp-context-guide summary').click();
  assert.match(await page.locator('.bp-context-guide').innerText(), /نتیجهٔ کلیدی/);
  await page.locator('[data-guide-kind="KR"]').click();
  assert.equal(await page.locator('#goalForm [name="kind"]').inputValue(), 'KR');
  await page.screenshot({path:'/tmp/behparvar-okr-mobile.png', fullPage:true});

  await page.goto('http://127.0.0.1:40469/session6-tool-perdoo.html', {waitUntil:'domcontentloaded'});
  await page.locator('.learning-guide summary').click();
  assert.match(await page.locator('.learning-guide').innerText(), /مثال عمومی/);
  assert.match(await page.locator('.learning-guide').innerText(), /نمونهٔ پیشنهادی برای به‌پرور/);
  await page.screenshot({path:'/tmp/behparvar-okr-workshop-mobile.png', fullPage:true});

  assert.deepEqual(errors, []);
  await browser.close();
  console.log('OKR contextual guidance and mobile layout passed.');
})().catch(error => { console.error(error); process.exitCode=1; });
