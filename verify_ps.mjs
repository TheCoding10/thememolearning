import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewportSize({ width: 1280, height: 800 });
try {
  await page.goto('http://localhost:5175/courses/math/algebra-1/linear-functions', { waitUntil: 'domcontentloaded', timeout: 15000 });
  await page.waitForTimeout(2000);
  const heartsBtn = page.locator('button').filter({ hasText: 'Hearts:' });
  const count = await heartsBtn.count();
  console.log('Hearts buttons:', count);
  if (count > 0) { await heartsBtn.first().click(); await page.waitForTimeout(600); }
  await page.screenshot({ path: 'C:/Users/praya/Downloads/heart_shop_modal.png' });
  console.log('Screenshot saved');
  const title = await page.locator('h2', { hasText: 'Heart Shop' }).isVisible();
  const sub = await page.locator('text=Restore your hearts to keep playing').isVisible();
  console.log('Title:', title, 'Sub:', sub);
} catch(e) { console.log('Error:', e.message.slice(0,100)); }
await browser.close();
