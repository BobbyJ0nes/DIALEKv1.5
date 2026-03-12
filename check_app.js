const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP('http://localhost:9222');
  const context = browser.contexts()[0];
  const page = await context.newPage();

  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', err => errors.push('PAGE_ERROR: ' + err.message));

  await page.goto('http://localhost:8080', { waitUntil: 'networkidle', timeout: 15000 });
  await new Promise(r => setTimeout(r, 3000));

  console.log('URL:', page.url());
  console.log('Title:', await page.title());
  console.log('Errors:', JSON.stringify(errors, null, 2));

  const rootInfo = await page.evaluate(() => {
    const root = document.getElementById('root');
    return {
      innerHTML_length: root?.innerHTML?.length || 0,
      innerHTML_preview: root?.innerHTML?.substring(0, 1000) || '',
      childCount: root?.children?.length || 0
    };
  });
  console.log('Root innerHTML length:', rootInfo.innerHTML_length);
  console.log('Root children:', rootInfo.childCount);
  console.log('Root preview:', rootInfo.innerHTML_preview);

  await page.screenshot({ path: './.playwright-cli/dialek-lvbl-check.png' });
  console.log('Screenshot saved.');
  process.exit(0);
})().catch(e => { console.error(e.message); process.exit(1); });
