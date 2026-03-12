const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP('http://localhost:9222');
  const context = browser.contexts()[0];
  const pages = context.pages();
  const page = pages.find(p => p.url().includes('lovable.dev')) || pages[0];

  // Click placeholder.svg
  await page.locator('div[role="button"] span:text-is("placeholder.svg")').click();
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: './.playwright-cli/placeholder-view.png' });

  // Try to get any text content from the editor area
  const editorContent = await page.evaluate(() => {
    // Try CodeMirror
    const cm = document.querySelector('.cm-editor .cm-content');
    if (cm) return { source: 'cm', text: cm.innerText };
    // Try any pre/code element
    const pre = document.querySelector('pre');
    if (pre) return { source: 'pre', text: pre.innerText };
    // Try the main content area
    const main = document.querySelector('[class*="editor-content"], [class*="code-viewer"]');
    if (main) return { source: 'main', text: main.innerText };
    return { source: 'none', text: '' };
  });

  console.log('Editor content source:', editorContent.source, 'length:', editorContent.text.length);
  if (editorContent.text.length > 0 && editorContent.text.length < 200) {
    console.log('Content:', editorContent.text);
  }

  process.exit(0);
})().catch(e => { console.error(e.message); process.exit(1); });
