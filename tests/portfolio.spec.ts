import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { projects } from '../src/content/projects';

const origin = (process.env.SITE_ORIGIN ?? 'https://maxim-schreiber.vercel.app').replace(/\/$/, '');
const routes = ['/', '/projects', '/experience', '/about', '/contact', ...projects.map(({ slug }) => '/projects/' + slug)];

test('all pages render with unique metadata and local resources', async ({ page, request }) => {
  const errors: string[] = [];
  const external: string[] = [];
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('request', (visit) => { if (!visit.url().startsWith('http://127.0.0.1:3091/')) external.push(visit.url()); });
  await page.route(/^https?:\/\/(?!127\.0\.0\.1:3091\/)/, (route) => route.abort());

  for (const route of routes) {
    expect((await page.goto(route))?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    titles.add(await page.title());
    descriptions.add(await page.locator('meta[name="description"]').getAttribute('content') ?? '');
    await expect(page.getByRole('link', { name: /playground|live demo/i })).toHaveCount(0);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    expect(new URL((await canonical.getAttribute('href')) ?? '').href).toBe(new URL(route, origin).href);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', origin + '/opengraph-image');
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', origin + '/opengraph-image');
  }
  expect(titles.size).toBe(routes.length);
  expect(descriptions.size).toBe(routes.length);
  expect(descriptions).not.toContain('');
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
  expect((await request.get('/projects/unknown-case')).status()).toBe(404);
  const robots = await (await request.get('/robots.txt')).text();
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(robots).toContain('Allow: /');
  expect(robots).not.toContain('Disallow: /');
  expect(robots).toContain('Sitemap: ' + origin + '/sitemap.xml');
  expect([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])).toEqual(routes.map((route) => origin + route));
  expect((await request.get('/opengraph-image')).headers()['content-type']).toContain('image/png');
  for (const rel of ['icon', 'apple-touch-icon']) {
    const href = await page.locator(`link[rel="${rel}"]`).getAttribute('href');
    expect(href).toBeTruthy();
    const icon = await request.get(new URL(href ?? '', page.url()).href);
    expect(icon.status()).toBe(200);
    expect(icon.headers()['content-type']).toContain('image/png');
  }
});

for (const width of [360, 390, 768, 1024, 1440]) {
  test('all routes fit at ' + width + ' pixels', async ({ page }) => {
    await page.setViewportSize({ width, height: 950 });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator('h1')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth), route).toBeLessThanOrEqual(width);
    }
  });
}

test('keyboard, theme persistence, and project links work', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Work', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('combobox', { name: 'Color theme' }).selectOption('light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.getByRole('combobox', { name: 'Color theme' })).toHaveValue('light');
  await page.getByRole('combobox', { name: 'Color theme' }).selectOption('system');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme');
  await page.getByRole('link', { name: 'Explore my work' }).click();
  await expect(page).toHaveURL(/#work$/);
  await page.getByRole('link', { name: 'Read the AluminCRM case study', exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/alumincrm$/);
  await page.getByRole('link', { name: 'CAD & manufacturing' }).click();
  await expect(page).toHaveURL(/#cad$/);
  await expect(page.getByRole('link', { name: 'AluminCRM website' })).toHaveAttribute('href', 'https://alumincrm.com/');
  await menu.click();
  await page.getByRole('link', { name: 'Work', exact: true }).first().click();
  await expect(page).toHaveURL(/\/projects$/);
  await page.getByRole('link', { name: 'Finni' }).click();
  await expect(page).toHaveURL(/\/projects\/finni$/);
});

test('automated accessibility audit in both themes and private screenshots', async ({ page }) => {
  for (const colorScheme of ['dark', 'light'] as const) {
    await page.emulateMedia({ colorScheme });
    for (const route of routes) {
      await page.goto(route);
      const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      expect(audit.violations, colorScheme + ' ' + route).toEqual([]);
    }
  }
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  for (const [width, height] of [[1440, 960], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.screenshot({ path: '.private/home-' + width + '.png', fullPage: true });
  }
  await page.goto('/projects/alumincrm');
  await page.screenshot({ path: '.private/alumincrm-390.png', fullPage: true });
});

test('AluminCRM keeps its case media and ADU shows its own gallery', async ({ page, request }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero img[src*="3d-configurator"]')).toHaveCount(0);
  const cover = page.getByRole('link', { name: 'Read the AluminCRM case study from the cover' });
  await expect(cover).toBeVisible();
  await expect.poll(() => cover.locator('img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await page.goto('/projects/alumincrm#cad');
  const images = page.locator('figure.case-image');
  await expect(images).toHaveCount(17);
  for (const figure of await images.all()) {
    await figure.scrollIntoViewIfNeeded();
    await expect.poll(() => figure.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    const href = await figure.getByRole('link').getAttribute('href');
    const source = await request.get(href ?? '');
    expect(source.status()).toBe(200);
    expect(source.headers()['content-type']).toContain('image/webp');
  }
  const fullSize = page.getByRole('link', { name: 'Open full-size image of 3D configurator in a new tab' });
  const [opened] = await Promise.all([page.waitForEvent('popup'), fullSize.click()]);
  await expect(opened).toHaveURL(/\/images\/projects\/alumincrm\/3d-configurator\.webp$/);
  await opened.close();
  await page.goto('/projects/adu-360');
  await expect(images).toHaveCount(4);
  for (const figure of await images.all()) {
    await figure.scrollIntoViewIfNeeded();
    await expect.poll(() => figure.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    const href = await figure.getByRole('link').getAttribute('href');
    expect(href).toMatch(/^\/images\/projects\/adu-360\//);
    expect((await request.get(href ?? '')).status()).toBe(200);
  }
});

test('Diana Myuri case shows five screenshots and the public site link', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/projects/diana-myuri');
  await expect(page.getByRole('link', { name: 'Diana Myuri website' })).toHaveAttribute('href', 'https://www.dianamyuri.com/');
  const images = page.locator('figure.case-image img');
  await expect(images).toHaveCount(5);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
});

test('project cards show approved imagery and conceptual fallbacks in both themes', async ({ page }) => {
  for (const [width, theme] of [[1440, 'light'], [390, 'dark']] as const) {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
    await page.goto('/#work');
    const cards = page.locator('article.project-card');
    await expect(cards).toHaveCount(7);
    await expect(page.locator('.project-card--featured')).toHaveCount(1);
    await expect(cards.locator('img')).toHaveCount(6);
    await expect(page.locator('.project-card--featured img')).toHaveCount(3);
    await expect(page.getByRole('link', { name: 'Contact me' })).toHaveAttribute('href', '/contact');
    await expect(cards.locator('img[src*="finni%2Fprogress.webp"]')).toHaveCount(1);
    await expect(cards.locator('img[src*="adu-360%2Fpanorama-entry.webp"]')).toHaveCount(1);
    await expect(cards.locator('.project-card__diagram')).toHaveCount(3);
    for (const card of await cards.all()) await card.scrollIntoViewIfNeeded();
    for (const image of await cards.locator('img').all()) {
      await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    }
    await page.locator('#work').screenshot({ path: '/tmp/maxim-cards-' + width + '.png' });
  }
  await page.getByRole('link', { name: 'Read the AluminCRM case study', exact: true }).click();
  await expect(page.locator('.case-head').getByRole('link', { name: 'Pashkovsky Group website' })).toHaveAttribute('href', 'https://www.pashkovsky-group.com/he');
  await expect(page.locator('#website img')).toHaveCount(5);
});

test('contact links, clipboard, footer and About summary work on mobile', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/contact');
  const cards = page.getByRole('list', { name: 'Contact methods' });
  for (const [label, href] of [
    ['Email', 'mailto:max25782@gmail.com'],
    ['Phone', 'tel:+972524494848'],
    ['WhatsApp', 'https://wa.me/972524494848'],
    ['LinkedIn', 'https://www.linkedin.com/in/maxim-schreiber'],
    ['GitHub', 'https://github.com/max25782'],
  ]) {
    await expect(cards.getByRole('link', { name: label, exact: true })).toHaveAttribute('href', href);
  }
  for (const [label, value] of [['email', 'max25782@gmail.com'], ['phone', '+972 52 449 4848']]) {
    await cards.getByRole('button', { name: 'Copy ' + label }).click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(value);
  }
  const footer = page.getByRole('contentinfo');
  for (const label of ['Email', 'LinkedIn', 'GitHub']) {
    await expect(footer.getByRole('link', { name: label, exact: true })).toBeVisible();
  }
  await page.goto('/about');
  await expect(page.getByRole('heading', { name: 'Professional summary' })).toBeVisible();
  await expect(page.getByText('Open to remote work and relocation.', { exact: false })).toBeVisible();
  await expect(page.locator('.about-summary img')).toHaveCount(0);
});

test('six capability cards render and both resume controls download the approved PDF', async ({ page, request }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.getByRole('list', { name: 'Engineering disciplines' }).getByRole('heading')).toHaveCount(6);
  for (const label of ['Download CV', 'Resume']) {
    const link = page.getByRole('link', { name: label, exact: true });
    await expect(link).toHaveAttribute('href', '/resume.pdf');
    const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
    expect(download.suggestedFilename()).toBe('Maxim-Schreiber-CV.pdf');
    expect(await download.failure()).toBeNull();
  }
  const response = await request.get('/resume.pdf');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/pdf');
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.getByRole('link', { name: 'Resume', exact: true })).toBeVisible();
});
