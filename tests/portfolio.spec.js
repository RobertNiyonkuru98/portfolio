import { test, expect } from '@playwright/test';

const PAGES = ['/', '/work.html', '/about.html', '/work/e-vuze.html', '/work/medimatch.html', '/work/pulsetrack.html', '/work/mteas.html'];
const WIDTHS = [1440, 1024, 768, 390];

test.describe('pages', () => {
  for (const path of PAGES) {
    test(`${path} responds, has one h1, no console errors`, async ({ page }) => {
      const errors = [];
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
      page.on('pageerror', (e) => errors.push(String(e)));
      const res = await page.goto(path, { waitUntil: 'networkidle' });
      expect(res.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      expect(errors).toEqual([]);
    });

    for (const w of WIDTHS) {
      test(`${path} has no horizontal overflow at ${w}px`, async ({ page }) => {
        await page.setViewportSize({ width: w, height: 900 });
        await page.goto(path, { waitUntil: 'networkidle' });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow).toBeLessThanOrEqual(0);
      });
    }
  }
});

test('every image loads and has alt text', async ({ page }) => {
  for (const path of PAGES) {
    await page.goto(path, { waitUntil: 'networkidle' });
    const bad = await page.evaluate(() => [...document.querySelectorAll('img')]
      .filter((i) => !i.complete || i.naturalWidth === 0 || (!i.getAttribute('alt') && !(i.hasAttribute('alt') && i.closest('a')?.innerText.trim())))
      .map((i) => i.getAttribute('src')));
    expect(bad, path).toEqual([]);
  }
});

test('internal links resolve', async ({ page }) => {
  const seen = new Set();
  for (const path of PAGES) {
    await page.goto(path, { waitUntil: 'networkidle' });
    const links = await page.evaluate(() => [...document.querySelectorAll('a[href]')]
      .map((a) => a.getAttribute('href'))
      .filter((h) => h && !/^(https?:|mailto:|tel:|#)/.test(h)));
    links.forEach((l) => seen.add(l.split('#')[0]));
  }
  for (const href of seen) {
    if (!href) continue;
    const url = href.startsWith('/') ? href : '/' + href;
    const res = await page.request.get(url);
    expect(res.status(), href).toBe(200);
  }
});

test('résumé button opens the PDF', async ({ page }) => {
  await page.goto('/');
  const btn = page.locator('.nav-cta a');
  await expect(btn).toHaveAttribute('href', /Robert-Niyonkuru-Resume\.pdf$/);
  const pdf = await page.request.get('/assets/Robert-Niyonkuru-Resume.pdf');
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()['content-type']).toContain('application/pdf');
});

test('work filters filter cards and update the count', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('.project');
  await expect(cards).toHaveCount(4);
  await page.getByRole('button', { name: 'Mobile' }).click();
  await expect(page.locator('.project:visible')).toHaveCount(3);
  await expect(page.locator('[data-count]')).toHaveText('03 projects');
  await page.getByRole('button', { name: 'Applied ML' }).click();
  await expect(page.locator('.project:visible')).toHaveCount(1);
  await page.getByRole('button', { name: 'All' }).click();
  await expect(page.locator('.project:visible')).toHaveCount(4);
});

test('copy email shows the Copied state and a toast', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  const btn = page.locator('[data-copy]').first();
  await btn.click();
  await expect(page.locator('.toast')).toHaveClass(/is-on/);
  await expect(page.locator('.toast')).toHaveText('Email copied to clipboard');
  await expect(btn).toContainText('Copied');
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  expect(clip).toBe('tonyquano98@gmail.com');
});

test('about portrait is a portrait crop and visible', async ({ page }) => {
  await page.goto('/about.html', { waitUntil: 'networkidle' });
  const box = await page.locator('.portrait--about img').boundingBox();
  expect(box).not.toBeNull();
  const ratio = box.width / box.height;
  expect(ratio).toBeGreaterThan(0.72);
  expect(ratio).toBeLessThan(0.88);
  const w = await page.locator('.portrait--about img').evaluate((i) => i.naturalWidth);
  expect(w).toBeGreaterThan(0);
});

test('mobile keeps navigation reachable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.locator('.nav-links a', { hasText: 'Work' })).toBeVisible();
  await page.locator('.nav-links a', { hasText: 'About' }).click();
  expect(page.url()).toContain('#about');
  await expect(page.locator('#about')).toBeInViewport();
});

test('keyboard focus is visible on the hero', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.keyboard.press('Tab'); // skip link
  await page.keyboard.press('Tab'); // brand
  const outline = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
  expect(outline).not.toBe('none');
});

test('GitHub tab lists public repositories and nothing from the employer', async ({ page }) => {
  await page.goto('/work.html');
  await expect(page.locator('#panel-github')).toBeHidden();
  await page.getByRole('tab', { name: 'All projects on GitHub' }).click();
  await expect(page.locator('.repo').first()).toBeVisible();
  await expect(page.locator('#panel-selected')).toBeHidden();
  expect((await page.locator('#panel-github').innerText()).toLowerCase()).not.toContain('verlet');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('#panel-selected')).toBeVisible();
});

test('#github opens the GitHub tab, with no calls to the API', async ({ page }) => {
  const api = [];
  page.on('request', (r) => { if (r.url().includes('api.github.com')) api.push(r.url()); });
  await page.goto('/work.html#github', { waitUntil: 'networkidle' });
  await expect(page.locator('#panel-github')).toBeVisible();
  expect(api).toEqual([]);
});

test('case study screenshots keep their proportions on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/work/e-vuze.html', { waitUntil: 'networkidle' });
  for (const img of await page.locator('.case-media img').all()) {
    await img.scrollIntoViewIfNeeded();
    const off = await img.evaluate((i) => Math.abs(i.clientWidth / i.clientHeight - i.naturalWidth / i.naturalHeight));
    expect(off).toBeLessThan(0.02);
  }
});

test('pages have a canonical URL and a social image that exists', async ({ page }) => {
  for (const path of PAGES) {
    await page.goto(path);
    await expect(page.locator('link[rel=canonical]')).toHaveCount(1);
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect((await page.request.get(new URL(og).pathname)).status()).toBe(200);
  }
});

test('repository search and language filter narrow the list', async ({ page }) => {
  await page.goto('/work.html#github', { waitUntil: 'networkidle' });
  const repos = page.locator('.repo');
  const all = await repos.count();
  const search = page.getByRole('searchbox', { name: 'Search repositories' });
  await search.fill('pharmacy');
  await expect.poll(() => repos.count()).toBeLessThan(all);
  await search.fill('zzzz-no-such-repo');
  await expect(page.getByText('No repository matches that search.')).toBeVisible();
  await search.fill('');
  await page.getByRole('button', { name: 'Python', exact: true }).click();
  await expect.poll(() => repos.count()).toBeLessThan(all);
  for (const meta of await page.locator('.repo .mono').allInnerTexts()) expect(meta).toContain('Python');
});

test('every project is linked from the first screen, desktop and phone', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto('/', { waitUntil: 'networkidle' });
  const links = page.locator('.hero__strip a');
  await expect(links).toHaveCount(4);
  for (const link of await links.all()) await expect(link).toBeInViewport({ ratio: 0.9 });
  await page.setViewportSize({ width: 390, height: 844 });
  for (const link of await links.all()) await expect(link).toBeInViewport({ ratio: 0.9 });
});

test('contact offers emails with the subject filled in', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('.contact__reasons a');
  await expect(links).toHaveCount(3);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('href', /^mailto:tonyquano98@gmail\.com\?subject=[^&]+&body=/);
  }
});

test('card spotlight stays off when reduced motion is requested', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.project.has-spotlight')).toHaveCount(4);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(page.locator('.project.has-spotlight')).toHaveCount(0);
});

test('motion can be paused, and reduced motion lists every tool', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Pause motion' }).click();
  await expect(page.locator('html')).toHaveClass(/motion-off/);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Play motion' })).toBeVisible();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.toolband__list li')).toHaveCount(14);
  await expect(page.locator('.toolband__list li').last()).toBeVisible();
  await expect(page.locator('.toolband__loop')).toBeHidden();
});

test('filtered panels leave no gap on desktop', async ({ page }) => {
  await page.goto('/');
  // Two results: both full width. Three: one wide, then a pair.
  await page.getByRole('button', { name: 'Healthcare' }).click();
  await expect(page.locator('.project.is-wide:visible')).toHaveCount(2);
  await page.getByRole('button', { name: 'Mobile' }).click();
  await expect(page.locator('.project.is-wide:visible')).toHaveCount(1);
  await page.getByRole('button', { name: 'All' }).click();
  await expect(page.locator('.project.is-wide:visible')).toHaveCount(2);
});

test('each project page links on to the next, and the phone dock reaches every section', async ({ page }) => {
  await page.goto('/work/e-vuze.html');
  for (const next of ['medimatch', 'pulsetrack', 'mteas', 'e-vuze']) {
    await page.locator('.next-card').click();
    await expect(page).toHaveURL(new RegExp(`/work/${next}\\.html$`));
  }
  await page.setViewportSize({ width: 390, height: 844 });
  for (const name of ['Home', 'Work', 'About', 'Contact']) {
    await expect(page.locator('.nav-links a', { hasText: name })).toBeInViewport({ ratio: 1 });
  }
});

test('each project page draws how it works, within the width of a phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const slug of ['e-vuze', 'medimatch', 'pulsetrack', 'mteas']) {
    await page.goto(`/work/${slug}.html`);
    await expect(page.locator('.flow__node').first()).toBeAttached();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
});

test('the RN mark shows in the header and every icon file loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.brand img')).toBeVisible();
  for (const file of ['/favicon.svg', '/favicon.png', '/apple-touch-icon.png', '/icon-192.png', '/icon-512.png', '/site.webmanifest']) {
    expect((await page.request.get(file)).status()).toBe(200);
  }
});
