// Rebuild the résumé PDF after editing resume.html: npm run resume
import { chromium } from '@playwright/test';
import { fileURLToPath } from 'node:url';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(new URL('./resume.html', import.meta.url).href);
await page.pdf({
  path: fileURLToPath(new URL('../public/assets/Robert-Niyonkuru-Resume.pdf', import.meta.url)),
  preferCSSPageSize: true,
});
await browser.close();
