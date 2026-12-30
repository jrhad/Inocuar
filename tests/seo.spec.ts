import { expect, test } from '@playwright/test';
import sharp from 'sharp';

const site = 'https://inocuar-blond.vercel.app';
const routes = ['/', '/contacto/'];

test('metadata is rendered without JavaScript and unique per public page', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const route of routes) {
    const response = await page.goto(`http://localhost:4340${route}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es-CO');
    await expect(page.locator('h1')).toHaveCount(1);
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(title).toMatch(/INOCUAR/);
    expect(title.length).toBeLessThan(80);
    expect(description?.length).toBeGreaterThan(90);
    expect(description?.length).toBeLessThan(200);
    expect(titles.has(title)).toBe(false);
    expect(descriptions.has(description!)).toBe(false);
    titles.add(title);
    descriptions.add(description!);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${site}${route}`);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /^index, follow/);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      'content',
      `${site}${route}`,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      `${site}/images/inocuar-social.jpg`,
    );
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
      'content',
      '1200',
    );
    await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute(
      'content',
      '630',
    );
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
      'content',
      `${site}/images/inocuar-social.jpg`,
    );
    const fonts = await page.locator('link[rel="preload"][as="font"]').count();
    expect(fonts).toBe(2);
    await expect(page.locator('footer')).toContainText('+57 300 151 6187');
  }
  await page.goto('http://localhost:4340/');
  await expect(page.locator('[data-service-card]')).toHaveCount(13);
  await expect(page.locator('.service-question-list details')).toHaveCount(5);
  await page.locator('.service-question-list summary').first().click();
  await expect(page.locator('.service-question-list details').first()).toHaveAttribute('open', '');
  await context.close();
});

test('service queries and tracking parameters keep the clean contact canonical', async ({
  page,
}) => {
  await page.goto('/contacto/?servicio=control-ambiental&utm_source=whatsapp');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${site}/contacto/`);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    'content',
    `${site}/contacto/`,
  );
  await expect(page.locator('input[value="control-ambiental"]')).toBeChecked();
});

test('sitemap and robots expose only the two indexable canonical pages', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(`Sitemap: ${site}/sitemap-index.xml`);
  expect(await robots.text()).not.toContain('Disallow: /');
  const index = await request.get('/sitemap-index.xml');
  expect(index.status()).toBe(200);
  const children = [...(await index.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => match[1],
  );
  const urls = [];
  for (const child of children) {
    expect(child.startsWith(`${site}/`)).toBe(true);
    const response = await request.get(new URL(child).pathname);
    expect(response.status()).toBe(200);
    urls.push(
      ...[...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]),
    );
  }
  expect(urls.sort()).toEqual([`${site}/`, `${site}/contacto/`].sort());
});

test('JSON-LD describes the visible business and catalog with valid local targets', async ({
  page,
}) => {
  for (const route of routes) {
    await page.goto(route);
    const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
    expect(schema['@context']).toBe('https://schema.org');
    const business = schema['@graph'].find((item: any) => item['@type'] === 'LocalBusiness');
    expect(business.telephone).toBe('+573001516187');
    expect(business.address.addressCountry).toBe('CO');
    expect(business.address.streetAddress).toContain('Carrera 46 #38-62');
    expect(business.areaServed.map((item: any) => item.name)).toEqual(['Medellín', 'Bogotá']);
    expect(business).not.toHaveProperty('aggregateRating');
    expect(business).not.toHaveProperty('openingHours');
    expect(business.logo.url).toBe(`${site}/images/inocuar-logo-master.png`);
    const webPage = schema['@graph'].find(
      (item: any) => item['@type'] === (route === '/' ? 'WebPage' : 'ContactPage'),
    );
    expect(webPage.url).toBe(`${site}${route}`);
    if (route === '/') {
      const catalog = schema['@graph'].find((item: any) => item['@type'] === 'OfferCatalog');
      expect(catalog.itemListElement).toHaveLength(13);
      for (const offer of catalog.itemListElement) {
        const hash = new URL(offer.itemOffered.url).hash.slice(1);
        await expect(page.locator(`[id="${hash}"]`)).toHaveCount(1);
      }
    }
  }
});

test('all local links, images and brand assets resolve without missing resources', async ({
  page,
  request,
}) => {
  const targets = new Set<string>();
  const assetPaths = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    const links = await page
      .locator('a[href]')
      .evaluateAll((elements) => elements.map((el) => el.getAttribute('href')!));
    links
      .filter((href) => href.startsWith('/') || href.startsWith('#'))
      .forEach((href) => {
        const url = new URL(href, `http://localhost:4340${route}`);
        targets.add(`${url.pathname}${url.search}${url.hash}`);
      });
    const images = await page.locator('img').evaluateAll((elements) =>
      elements.map((el) => ({
        src: el.getAttribute('src')!,
        alt: el.getAttribute('alt'),
        width: Number(el.getAttribute('width')),
        height: Number(el.getAttribute('height')),
      })),
    );
    for (const image of images) {
      expect(image.alt).not.toBeNull();
      expect(image.width).toBeGreaterThan(0);
      expect(image.height).toBeGreaterThan(0);
      assetPaths.add(image.src);
    }
    const ids = await page.locator('[id]').evaluateAll((elements) => elements.map((el) => el.id));
    expect(new Set(ids).size).toBe(ids.length);
  }
  for (const target of targets) {
    const url = new URL(target, 'http://localhost:4340');
    const response = await request.get(`${url.pathname}${url.search}`);
    expect(response.status(), target).toBe(200);
    if (url.hash) {
      const html = await response.text();
      expect(html, target).toContain(`id="${decodeURIComponent(url.hash.slice(1))}"`);
    }
  }
  assetPaths.add('/images/inocuar-social.jpg');
  assetPaths.add('/images/inocuar-favicon-color.png');
  assetPaths.add('/images/inocuar-logo-master.png');
  assetPaths.add('/images/inocuar-apple-touch-icon.png');
  for (const path of assetPaths) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()['content-type'], path).toMatch(/^image\//);
  }
  const image = await sharp('public/images/inocuar-social.jpg').metadata();
  expect([image.width, image.height, image.format]).toEqual([1200, 630, 'jpeg']);
});

test('missing pages with or without a trailing slash use the branded 404', async ({ page }) => {
  for (const route of [
    '/una-pagina-que-no-existe',
    '/una-pagina-que-no-existe/',
    '/archivo-inexistente.html',
  ]) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toHaveText('Esta página no está disponible.');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    await expect(page.locator('body')).not.toContainText('Your site is configured');
  }
});

test('mobile layout and titles keep their content without horizontal overflow', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of routes) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `${route} ${width}px`,
      ).toBe(true);
      const title = page.locator(route === '/' ? '.contact-finale-title' : '.contact-page-title');
      expect(await title.evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    }
  }
});

test('quote navigation, city validation and WhatsApp payload still work', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/contacto/?servicio=control-ambiental');
  const next = page.locator('[data-quote-next]');
  await next.click();
  await next.click();
  await expect(page.locator('select[name="city"]')).toBeFocused();
  await page.locator('select[name="city"]').selectOption('Bogotá');
  await next.click();
  await page.locator('input[name="name"]').fill('Contacto de prueba');
  await page.locator('input[name="company"]').fill('Empresa de prueba');
  await next.click();
  await expect(page.locator('[data-quote-preview]')).toContainText('Ciudad: Bogotá');
  const href = await page.locator('[data-quote-send]').getAttribute('href');
  expect(href).toContain('https://wa.me/573001516187?');
  expect(new URL(href!).searchParams.get('text')).toContain('Control ambiental');
  await page.locator('[data-step-link="1"]').click();
  await expect(page.locator('select[name="city"]')).toHaveValue('Bogotá');
  expect(errors).toEqual([]);
});
