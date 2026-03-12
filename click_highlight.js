const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP('http://localhost:9222');
  const context = browser.contexts()[0];
  const pages = context.pages();
  let page = pages.find(p => p.url().includes('localhost:8080'));

  const wait = ms => new Promise(r => setTimeout(r, ms));

  // Wait for analysis to finish
  await wait(3000);

  // Find highlighted spans (grammar errors are red-ish, vocab are blue-ish, tutor yellow-ish)
  const highlights = await page.evaluate(() => {
    // Look for elements with highlight-related classes or inline styles
    const marks = document.querySelectorAll('mark, [class*="highlight"], [class*="grammar"], [class*="vocab"], [class*="tutor"]');
    return Array.from(marks).map(m => ({
      text: m.textContent?.substring(0, 50),
      className: m.className,
      tag: m.tagName
    }));
  });
  console.log('Highlights found:', highlights.length);
  highlights.forEach((h, i) => console.log(`  ${i}: [${h.tag}] "${h.text}" class="${h.className}"`));

  // Click on the first highlight
  if (highlights.length > 0) {
    const firstHighlight = page.locator('mark, [class*="grammar-error"], [class*="vocab-error"], [class*="tutor-highlight"]').first();
    if (await firstHighlight.count() > 0) {
      await firstHighlight.click();
      await wait(1500);
      await page.screenshot({ path: './.playwright-cli/walk-highlight-clicked.png' });
      console.log('Clicked first highlight, screenshot saved.');
    }
  }

  // Try clicking a different highlight type
  const vocabHighlight = page.locator('[class*="vocab"]').first();
  if (await vocabHighlight.count() > 0) {
    await vocabHighlight.click();
    await wait(1500);
    await page.screenshot({ path: './.playwright-cli/walk-vocab-clicked.png' });
    console.log('Clicked vocab highlight, screenshot saved.');
  }

  // Try clicking a tutor highlight
  const tutorHighlight = page.locator('[class*="tutor"]').first();
  if (await tutorHighlight.count() > 0) {
    await tutorHighlight.click();
    await wait(1500);
    await page.screenshot({ path: './.playwright-cli/walk-tutor-clicked.png' });
    console.log('Clicked tutor highlight, screenshot saved.');
  }

  process.exit(0);
})().catch(e => { console.error(e.message); process.exit(1); });
