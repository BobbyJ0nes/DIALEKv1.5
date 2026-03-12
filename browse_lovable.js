const { chromium } = require('playwright-core');
const fs = require('fs');

(async () => {
  const browser = await chromium.launchPersistentContext(
    'C:/Users/bilaa/AppData/Local/Temp/playwright_chromiumdev_profile-NtzKmm',
    {
      headless: false,
      viewport: { width: 1400, height: 900 },
      args: ['--remote-debugging-port=9222'],
    }
  );

  const page = browser.pages()[0] || await browser.newPage();
  await page.goto('https://lovable.dev/projects/b4110a19-07c1-4e5f-b9fe-a24bf1c53f25?view=codeEditor', { waitUntil: 'domcontentloaded', timeout: 60000 });

  console.log('Browser open at Lovable. Waiting for page to settle...');
  await page.waitForTimeout(8000);

  // Screenshot
  await page.screenshot({ path: './.playwright-cli/lovable-current.png' });
  console.log('Screenshot saved.');

  // Keep browser alive
  console.log('READY - browser staying open. CDP at ws://localhost:9222');
  await new Promise(() => {});
})();
