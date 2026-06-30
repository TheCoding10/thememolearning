import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewportSize({ width: 1280, height: 800 });

await page.goto('http://127.0.0.1:5175/courses/math/algebra-1/linear-functions', { waitUntil: 'domcontentloaded', timeout: 20000 });
await page.waitForTimeout(2500);
await page.screenshot({ path: 'C:/Users/praya/Downloads/lf_page.png' });
console.log('Page loaded');

const heartsBtn = page.locator('button').filter({ hasText: 'Hearts:' });
const count = await heartsBtn.count();
console.log('Hearts buttons found:', count);

if (count > 0) {
  await heartsBtn.first().click();
  await page.waitForTimeout(700);
}
await page.screenshot({ path: 'C:/Users/praya/Downloads/heart_shop_modal.png' });
console.log('Screenshot saved');

const checks = {
  'Heart Shop title': await page.locator('h2', { hasText: 'Heart Shop' }).isVisible(),
  'Subtitle': await page.locator('text=Restore your hearts to keep playing').isVisible(),
  'CURRENT HEARTS card': await page.locator('text=Current Hearts').isVisible(),
  'YOUR TOKENS card': await page.locator('text=Your Tokens').isVisible(),
  'Rate row': await page.getByText(/1 Heart = \d+ Tokens/i).isVisible(),
  'Cancel button': await page.locator('button', { hasText: 'Cancel' }).isVisible(),
  'Buy button': await page.locator('button', { hasText: /Buy 1 Heart/ }).isVisible(),
  'Full hearts msg': await page.locator('text=Your hearts are already full').isVisible(),
};
for (const [k, v] of Object.entries(checks)) console.log(`${v ? '✅' : '❌'} ${k}`);

await browser.close();
