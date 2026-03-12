const { chromium } = require('playwright-core');

(async () => {
  const browser = await chromium.connectOverCDP('http://localhost:9222');
  const context = browser.contexts()[0];
  const pages = context.pages();
  const page = pages.find(p => p.url().includes('lovable.dev')) || pages[0];
  
  console.log('Page URL:', page.url());

  // Click on hooks folder first to expand it if needed
  // Then click hooks/use-toast.ts specifically
  // We need to find the hooks/use-toast.ts in the tree (not ui/use-toast.ts)
  
  // First let's see the file tree
  const treeItems = await page.evaluate(() => {
    const spans = document.querySelectorAll('div[role="button"] span');
    return Array.from(spans).map(s => s.textContent);
  });
  console.log('Tree items:', treeItems.filter(t => t.includes('use-toast')));

  // Click on the hooks folder use-toast.ts
  // The hooks folder items come before ui folder items in the tree
  const useToastButtons = await page.locator('div[role="button"] span:text-is("use-toast.ts")').all();
  console.log('Found', useToastButtons.length, 'use-toast.ts entries');
  
  // Click the first one (should be hooks/use-toast.ts based on tree order)
  // But we need to verify - let's click it and check the tab
  if (useToastButtons.length > 0) {
    await useToastButtons[0].click();
    await new Promise(r => setTimeout(r, 2000));
    
    // Check tab to see which file is open
    const tabText = await page.evaluate(() => {
      const tabs = document.querySelectorAll('[role="tab"]');
      return Array.from(tabs).map(t => t.textContent).filter(t => t.includes('use-toast'));
    });
    console.log('Tab text:', tabText);
    
    // Try copy button
    const copyBtn = page.locator('button[aria-label="Copy file content"]');
    await copyBtn.click();
    await new Promise(r => setTimeout(r, 500));
    
    const content = await page.evaluate(() => navigator.clipboard.readText());
    console.log('--- HOOKS use-toast.ts content (first entry) ---');
    console.log(content);
    console.log('--- END ---');
    console.log('Length:', content.length);
  }
  
  process.exit(0);
})().catch(e => { console.error(e.message); process.exit(1); });
