const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP('http://localhost:9222');
  const context = browser.contexts()[0];
  const pages = context.pages();
  let page = pages.find(p => p.url().includes('localhost:8080'));
  if (!page) {
    page = await context.newPage();
    await page.goto('http://localhost:8080', { waitUntil: 'networkidle', timeout: 15000 });
  }
  
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let step = 1;
  const shot = async (name) => {
    await page.screenshot({ path: `./.playwright-cli/walk-${step}-${name}.png`, fullPage: false });
    console.log(`Step ${step}: ${name}`);
    step++;
  };

  // Step 1: Landing view
  await page.reload({ waitUntil: 'networkidle' });
  await wait(2000);
  await shot('landing');

  // Step 2: Scroll down the conversation to see all messages
  const main = page.locator('main');
  await main.evaluate(el => el.scrollTo(0, el.scrollHeight));
  await wait(1000);
  await shot('scrolled-down');

  // Step 3: Click "Analyze" button
  const analyzeBtn = page.locator('button:has-text("Analyze")');
  const analyzeBtnExists = await analyzeBtn.count();
  console.log('Analyze button found:', analyzeBtnExists);
  if (analyzeBtnExists > 0) {
    await analyzeBtn.click();
    await wait(3000);
    await shot('after-analyze-click');
  }

  // Step 4: Check for any loading states or error toasts
  await wait(2000);
  await shot('analyze-result');

  // Step 5: Click Conversation 2
  const conv2 = page.locator('text=The "Dialect" Project');
  if (await conv2.count() > 0) {
    await conv2.click();
    await wait(2000);
    await shot('conversation-2');
  }

  // Step 6: Scroll conversation 2
  await main.evaluate(el => el.scrollTo(0, el.scrollHeight));
  await wait(1000);
  await shot('conversation-2-scrolled');

  // Step 7: Click Conversation 3
  const conv3 = page.locator('text=Feedback Loops and "Zone Out"');
  if (await conv3.count() > 0) {
    await conv3.click();
    await wait(2000);
    await shot('conversation-3');
  }

  // Step 8: Click Conversation 4
  const conv4 = page.locator('text=The Overthinker');
  if (await conv4.count() > 0) {
    await conv4.click();
    await wait(2000);
    await shot('conversation-4');
  }

  // Step 9: Scroll conversation 4
  await main.evaluate(el => el.scrollTo(0, el.scrollHeight));
  await wait(1000);
  await shot('conversation-4-scrolled');

  // Step 10: Collapse sidebar
  const collapseBtn = page.locator('text=« Sessions').first();
  if (await collapseBtn.count() > 0) {
    await collapseBtn.click();
    await wait(1000);
    await shot('sidebar-collapsed');
  }

  // Step 11: Expand sidebar again
  const expandBtn = page.locator('button:has-text("»")').first();
  if (await expandBtn.count() > 0) {
    await expandBtn.click();
    await wait(1000);
    await shot('sidebar-expanded');
  }

  // Step 12: Go back to conversation 1 and try analyze again, capture network
  const conv1 = page.locator('text=The "Animus" Project');
  if (await conv1.count() > 0) {
    await conv1.click();
    await wait(1000);
  }

  // Listen for network requests
  const networkRequests = [];
  page.on('request', req => {
    if (req.url().includes('supabase') || req.url().includes('analyze')) {
      networkRequests.push({ url: req.url(), method: req.method() });
    }
  });

  if (analyzeBtnExists > 0) {
    await analyzeBtn.click();
    await wait(5000);
    await shot('analyze-retry');
  }

  console.log('Network requests to supabase:', JSON.stringify(networkRequests, null, 2));

  // Step 13: Check footer content
  const footerText = await page.locator('footer').textContent();
  console.log('Footer text:', footerText);

  // Step 14: Check page dimensions and responsiveness
  const viewport = page.viewportSize();
  console.log('Viewport:', viewport);

  // Get all visible text to understand content
  const bodyText = await page.evaluate(() => {
    return document.body.innerText.substring(0, 3000);
  });
  console.log('\n--- Visible page text (first 3000 chars) ---');
  console.log(bodyText);

  process.exit(0);
})().catch(e => { console.error(e.message); process.exit(1); });
