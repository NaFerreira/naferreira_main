import { expect, test, type Page } from '@playwright/test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ORIGIN = 'https://naferreira.com.br';

type SitePage = {
  path: string;
  lang: 'pt-BR' | 'en';
  canonical: string;
  pt: string;
  en: string;
  xDefault: string;
  og: string;
};

const pages: SitePage[] = [
  {
    path: '/',
    lang: 'pt-BR',
    canonical: `${ORIGIN}/`,
    pt: `${ORIGIN}/`,
    en: `${ORIGIN}/en/`,
    xDefault: `${ORIGIN}/`,
    og: '/og/og-pt.png',
  },
  {
    path: '/en/',
    lang: 'en',
    canonical: `${ORIGIN}/en/`,
    pt: `${ORIGIN}/`,
    en: `${ORIGIN}/en/`,
    xDefault: `${ORIGIN}/`,
    og: '/og/og-en.png',
  },
  {
    path: '/sobre/',
    lang: 'pt-BR',
    canonical: `${ORIGIN}/sobre/`,
    pt: `${ORIGIN}/sobre/`,
    en: `${ORIGIN}/en/about/`,
    xDefault: `${ORIGIN}/sobre/`,
    og: '/og/og-pt.png',
  },
  {
    path: '/en/about/',
    lang: 'en',
    canonical: `${ORIGIN}/en/about/`,
    pt: `${ORIGIN}/sobre/`,
    en: `${ORIGIN}/en/about/`,
    xDefault: `${ORIGIN}/sobre/`,
    og: '/og/og-en.png',
  },
  {
    path: '/contato/',
    lang: 'pt-BR',
    canonical: `${ORIGIN}/contato/`,
    pt: `${ORIGIN}/contato/`,
    en: `${ORIGIN}/en/contact/`,
    xDefault: `${ORIGIN}/contato/`,
    og: '/og/og-pt.png',
  },
  {
    path: '/en/contact/',
    lang: 'en',
    canonical: `${ORIGIN}/en/contact/`,
    pt: `${ORIGIN}/contato/`,
    en: `${ORIGIN}/en/contact/`,
    xDefault: `${ORIGIN}/contato/`,
    og: '/og/og-en.png',
  },
  {
    path: '/privacidade/',
    lang: 'pt-BR',
    canonical: `${ORIGIN}/privacidade/`,
    pt: `${ORIGIN}/privacidade/`,
    en: `${ORIGIN}/en/privacy/`,
    xDefault: `${ORIGIN}/privacidade/`,
    og: '/og/og-pt.png',
  },
  {
    path: '/en/privacy/',
    lang: 'en',
    canonical: `${ORIGIN}/en/privacy/`,
    pt: `${ORIGIN}/privacidade/`,
    en: `${ORIGIN}/en/privacy/`,
    xDefault: `${ORIGIN}/privacidade/`,
    og: '/og/og-en.png',
  },
];

async function prepare(page: Page, lang: 'pt-BR' | 'en' = 'pt-BR') {
  await page.route('**/geo', (route) => route.fulfill({ json: { country: 'BR' } }));
  await page.route('https://pagead2.googlesyndication.com/**', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: '' }),
  );
  await page.addInitScript((selectedLang) => {
    localStorage.setItem('naferreira-consent', 'denied');
    if (selectedLang === 'en') localStorage.setItem('naferreira-lang', 'en');
  }, lang);
}

function readPngSize(file: string) {
  const buffer = readFileSync(file);
  expect(buffer.subarray(1, 4).toString()).toBe('PNG');
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

test.describe('SEO técnico e AdSense', () => {
  for (const item of pages) {
    test(`${item.path} tem metadados, Open Graph e JSON-LD válidos`, async ({ page }) => {
      await prepare(page, item.lang);
      await page.goto(item.path);

      await expect(page.locator('html')).toHaveAttribute('lang', item.lang);
      const title = await page.title();
      expect(title.length).toBeGreaterThan(10);
      expect(title.length).toBeLessThanOrEqual(60);

      const description = (await page.locator('meta[name="description"]').getAttribute('content')) ?? '';
      expect(description.length).toBeGreaterThanOrEqual(120);
      expect(description.length).toBeLessThanOrEqual(155);

      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index, follow/);
      await expect(page.locator('meta[name="google-adsense-account"]')).toHaveAttribute(
        'content',
        'ca-pub-7389204852523305',
      );
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', item.canonical);
      await expect(page.locator('link[hreflang="pt-BR"]')).toHaveAttribute('href', item.pt);
      await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', item.en);
      await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute('href', item.xDefault);

      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', `${ORIGIN}${item.og}`);
      await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1200');
      await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '630');
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
      await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', `${ORIGIN}${item.og}`);
      await expect(page.locator('main h1')).toHaveCount(1);

      const jsonLdText = await page.locator('script[type="application/ld+json"]').first().textContent();
      expect(jsonLdText).toBeTruthy();
      const data = JSON.parse(jsonLdText!);
      const graph = data['@graph'] as Array<Record<string, unknown>>;
      expect(graph.map((node) => node['@type'])).toEqual(
        expect.arrayContaining(['Person', 'ProfessionalService', 'WebSite']),
      );
      const person = graph.find((node) => node['@type'] === 'Person') as {
        name: string;
        email: string;
        address: { addressLocality: string; addressRegion: string };
      };
      expect(person.name).toBe('Natan Borges Ferreira');
      expect(person.address.addressLocality).toBe('Barretos');
      expect(person.address.addressRegion).toBe('SP');
      expect(person.email).toBe('naferreira.dev@gmail.com');

      const images = page.locator('main img');
      const total = await images.count();
      for (let index = 0; index < total; index += 1) {
        const alt = await images.nth(index).getAttribute('alt');
        expect(alt?.trim().length ?? 0).toBeGreaterThan(0);
      }

      const og = await page.request.get(item.og);
      expect(og.status()).toBe(200);
    });
  }

  test('home tem FAQ visível e seção de contato nas duas versões', async ({ page }) => {
    const versions = [
      { path: '/', lang: 'pt-BR', faqTitle: 'Dúvidas comuns, respondidas por texto', contactTitle: 'Vamos falar do seu projeto' },
      { path: '/en/', lang: 'en', faqTitle: 'Common questions, answered in text', contactTitle: "Let's talk about your project" },
    ] as const;

    for (const version of versions) {
      await prepare(page, version.lang);
      await page.goto(version.path);

      const faq = page.locator('#faq');
      await expect(faq).toContainText(version.faqTitle);
      await expect(faq.locator('li')).toHaveCount(11);

      const contact = page.locator('#contato');
      await expect(contact).toContainText(version.contactTitle);
      const wa = contact.locator('a[href^="https://wa.me/"]');
      await expect(wa).toHaveAttribute('target', '_blank');
      await expect(wa).toHaveAttribute('rel', /noopener/);
      await expect(wa).toHaveAttribute('rel', /noreferrer/);
    }
  });

  test('páginas de privacidade trazem os avisos exigidos pelo AdSense e LGPD', async ({ page }) => {
    const versions = [
      { path: '/privacidade/', lang: 'pt-BR' },
      { path: '/en/privacy/', lang: 'en' },
    ] as const;
    const texts = [
      'Natan Borges Ferreira',
      'naferreira.dev@gmail.com',
      'Google AdSense',
      'LGPD',
      'Google Analytics',
    ];
    const links = [
      'https://adssettings.google.com/',
      'https://www.aboutads.info/choices/',
      'https://optout.networkadvertising.org/',
      'https://policies.google.com/technologies/partner-sites',
      'https://policies.google.com/privacy',
    ];

    for (const version of versions) {
      await prepare(page, version.lang);
      await page.goto(version.path);

      const content = await page.locator('main').innerText();
      for (const text of texts) expect(content).toContain(text);
      for (const href of links) {
        await expect(page.locator(`main a[href="${href}"]`)).toHaveCount(1);
      }

      const external = page.locator('main a[href^="http"]');
      const count = await external.count();
      expect(count).toBeGreaterThan(0);
      for (let index = 0; index < count; index += 1) {
        await expect(external.nth(index)).toHaveAttribute('target', '_blank');
        await expect(external.nth(index)).toHaveAttribute('rel', /noopener/);
        await expect(external.nth(index)).toHaveAttribute('rel', /noreferrer/);
      }
    }
  });

  test('rodapé liga para Sobre, Contato e Privacidade no idioma certo', async ({ page }) => {
    await prepare(page, 'pt-BR');
    await page.goto('/');
    const ptFooter = page.locator('footer');
    await expect(ptFooter.getByRole('link', { name: 'Sobre', exact: true })).toHaveAttribute('href', '/sobre/');
    await expect(ptFooter.getByRole('link', { name: 'Contato', exact: true }).last()).toHaveAttribute(
      'href',
      '/contato/',
    );
    await expect(ptFooter.getByRole('link', { name: 'Política de privacidade' })).toHaveAttribute(
      'href',
      '/privacidade/',
    );

    await prepare(page, 'en');
    await page.goto('/en/');
    const enFooter = page.locator('footer');
    await expect(enFooter.getByRole('link', { name: 'About', exact: true })).toHaveAttribute('href', '/en/about/');
    await expect(enFooter.getByRole('link', { name: 'Privacy policy' })).toHaveAttribute('href', '/en/privacy/');
  });

  test('arquivos estáticos de SEO, sitemap e AdSense', () => {
    expect(readFileSync('dist/ads.txt', 'utf8').trim()).toBe(
      'google.com, pub-7389204852523305, DIRECT, f08c47fec0942fa0',
    );

    const robots = readFileSync('dist/robots.txt', 'utf8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    expect(robots).toContain('Sitemap: https://naferreira.com.br/sitemap.xml');

    expect(existsSync('dist/sitemap-index.xml')).toBe(true);
    expect(existsSync('dist/sitemap.xml')).toBe(true);
    expect(readFileSync('dist/sitemap.xml', 'utf8')).toBe(readFileSync('dist/sitemap-0.xml', 'utf8'));
    const sitemapFiles = readdirSync('dist').filter((file) => /^sitemap-.*\.xml$/.test(file));
    expect(sitemapFiles.length).toBeGreaterThan(0);
    const xml = sitemapFiles.map((file) => readFileSync(join('dist', file), 'utf8')).join('\n');
    for (const item of pages) expect(xml).toContain(`<loc>${item.canonical}</loc>`);
    expect(xml).not.toContain('/404');
    expect(xml).toContain('hreflang="pt-BR"');
    expect(xml).toContain('hreflang="en"');
    expect(xml).toContain('hreflang="x-default"');
    expect(xml).toContain(`${ORIGIN}/en/about/`);

    expect(readPngSize('public/og/og-pt.png')).toEqual({ width: 1200, height: 630 });
    expect(readPngSize('public/og/og-en.png')).toEqual({ width: 1200, height: 630 });

    const notFound = readFileSync('dist/404.html', 'utf8');
    expect(notFound).toContain('noindex, follow');
    expect(notFound).toContain('Página não encontrada');
    expect(notFound).not.toContain('rel="canonical"');

    const htmlFiles = pages.map((item) => {
      const rel =
        item.path === '/' ? 'index.html' : item.path === '/en/' ? 'en/index.html' : `${item.path.slice(1, -1)}/index.html`;
      return readFileSync(join('dist', rel), 'utf8');
    });
    const titles = htmlFiles.map((html) => html.match(/<title>(.*?)<\/title>/)?.[1] ?? '');
    const descriptions = htmlFiles.map(
      (html) => html.match(/<meta name="description" content="(.*?)">/)?.[1] ?? '',
    );
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  test('páginas novas não geram rolagem horizontal no celular', async ({ page, viewport }) => {
    test.skip((viewport?.width ?? 0) > 768, 'checagem focada em celular e tablet');
    for (const item of pages) {
      await prepare(page, item.lang);
      await page.goto(item.path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    }
  });
});
