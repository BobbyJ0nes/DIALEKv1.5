const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP('http://localhost:9222');
  const context = browser.contexts()[0];
  
  // Open a new page to localhost
  const page = await context.newPage();
  
  // Collect console errors
  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', err => errors.push('PAGE_ERROR: ' + err.message));

  await page.goto('http://localhost:8080', { waitUntil: 'networkidle', timeout: 15000 }).catch(() => {});
  // Try common Vite ports
  if (page.url().includes('error') || errors.length > 0 && errors.some(e => e.includes('ERR_CONNECTION_REFUSED'))) {
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle', timeout: 15000 }).catch(() => {});
  }
  
  await new Promise(r => setTimeout(r, 3000));
  
  console.log('URL:', page.url());
  console.log('Title:', await page.title());
  console.log('Errors:', JSON.stringify(errors, null, 2));
  
  // Check if root has content
  const rootContent = await page.evaluate(() => {
    const root = document.getElementById('root');
    return {
      innerHTML_length: root?.innerHTML?.length || 0,
      innerHTML_preview: root?.innerHTML?.substring(0, 500) || '',
      childCount: root?.children?.length || 0
    };
  });
  console.log('Root:', JSON.stringify(rootContent, null, 2));

  await page.screenshot({ path: './.playwright-cli/localhost-check.png' });
  console.log('Screenshot saved.');
  
  process.exit(0);
})().catch(e => { console.error(e.message); process.exit(1); });
