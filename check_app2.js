const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP('http://localhost:9222');
  const context = browser.contexts()[0];
  const pages = context.pages();
  
  // Find the localhost page or open a new one
  let page = pages.find(p => p.url().includes('localhost:8080'));
  if (!page) {
    page = await context.newPage();
    await page.goto('http://localhost:8080', { waitUntil: 'networkidle', timeout: 15000 });
  } else {
    await page.reload({ waitUntil: 'networkidle', timeout: 15000 });
  }
  
  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', err => errors.push('PAGE_ERROR: ' + err.message));

  await new Promise(r => setTimeout(r, 3000));

  console.log('URL:', page.url());
  const rootInfo = await page.evaluate(() => {
    const root = document.getElementById('root');
    return {
      innerHTML_length: root?.innerHTML?.length || 0,
      childCount: root?.children?.length || 0,
      preview: root?.innerHTML?.substring(0, 500) || ''
    };
  });
  console.log('Root innerHTML length:', rootInfo.innerHTML_length);
  console.log('Root children:', rootInfo.childCount);
  console.log('Errors:', JSON.stringify(errors));

  await page.screenshot({ path: './.playwright-cli/dialek-lvbl-fixed.png' });
  console.log('Screenshot saved.');
  process.exit(0);
})().catch(e => { console.error(e.message); process.exit(1); });
