import { expect, test, type Page } from '@playwright/test';

const GEO_URL = '**/geo';
const ANALYTICS_URL = 'https://www.googletagmanager.com/gtm.js?id=GTM-WCJVCCK6';

async function mockGeo(page: Page, country: string) {
  await page.unroute(GEO_URL);
  await page.route(GEO_URL, (route) => route.fulfill({ json: { country } }));
}

/** Registra os pedidos ao Google e responde vazio, para não mandar hits reais nos testes. */
async function mockAnalytics(page: Page) {
  const requests: string[] = [];
  await page.route(/https:\/\/(www\.)?(googletagmanager|google-analytics)\.com\/.*/, async (route) => {
    requests.push(route.request().url());
    await route.fulfill({ contentType: 'application/javascript', body: '' });
  });
  return requests;
}

test.beforeEach(async ({ page }) => {
  await mockGeo(page, 'BR');
  // O snippet do AdSense vem no head; os testes não chamam o Google de verdade.
  await page.route('https://pagead2.googlesyndication.com/**', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: '' }),
  );
  // A toolbar de desenvolvimento do Astro fica fixa no rodapé e cobre os botões do banner no dev.
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      const style = document.createElement('style');
      style.textContent = 'astro-dev-toolbar { display: none !important; }';
      document.head.append(style);
    });
  });
});

test.describe('banner de cookies e LGPD', () => {
  test('sem escolha: mostra o banner e não carrega o GTM', async ({ page }) => {
    const requests = await mockAnalytics(page);
    await page.goto('./');

    const banner = page.locator('[data-consent-banner]');
    await expect(banner).toBeVisible();
    await expect(banner).toContainText('Cookies de análise e publicidade');
    await expect(banner.getByRole('link', { name: 'Política de privacidade' })).toHaveAttribute(
      'href',
      '/privacidade/',
    );
    await expect(banner.getByRole('button', { name: 'Aceitar' })).toBeVisible();
    await expect(banner.getByRole('button', { name: 'Recusar' })).toBeVisible();
    await expect(page.locator('script[data-analytics]')).toHaveCount(0);
    expect(requests).toEqual([]);

    const consentDefault = await page.evaluate(() => {
      const w = window as unknown as { dataLayer?: ArrayLike<unknown>[] };
      return (w.dataLayer ?? []).map((entry) => Array.from(entry));
    });
    expect(consentDefault).toEqual([
      [
        'consent',
        'default',
        {
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          analytics_storage: 'denied',
        },
      ],
    ]);
  });

  test('recusar fecha o banner, guarda a escolha e não carrega o GTM', async ({ page }) => {
    const requests = await mockAnalytics(page);
    await page.goto('./');

    const deny = page.locator('[data-consent-banner] [data-consent="denied"]');
    await deny.focus();
    await page.keyboard.press('Enter');

    await expect(page.locator('[data-consent-banner]')).toBeHidden();
    expect(await page.evaluate(() => localStorage.getItem('naferreira-consent'))).toBe('denied');

    await page.reload();
    await expect(page.locator('[data-consent-banner]')).toBeHidden();
    await expect(page.locator('script[data-analytics]')).toHaveCount(0);
    await expect(page.locator('footer [data-consent-manage]')).toBeVisible();
    await expect(page.locator('footer [data-consent-manage]')).toHaveText('Preferências de cookies');
    expect(requests).toEqual([]);
  });

  test('aceitar carrega o GTM pedido e não mostra mais o banner', async ({ page }) => {
    const requests = await mockAnalytics(page);
    await page.goto('./');

    const banner = page.locator('[data-consent-banner]');
    await banner.getByRole('button', { name: 'Aceitar' }).click();

    await expect(banner).toBeHidden();
    expect(await page.evaluate(() => localStorage.getItem('naferreira-consent'))).toBe('granted');
    await expect.poll(() => requests).toContain(ANALYTICS_URL);

    const script = page.locator('script[data-analytics]');
    await expect(script).toHaveAttribute('src', ANALYTICS_URL);
    expect(await script.evaluate((element) => (element as HTMLScriptElement).async)).toBe(true);

    const layer = await page.evaluate(() => {
      const w = window as unknown as { dataLayer?: unknown[]; gtag?: unknown };
      return {
        gtag: typeof w.gtag,
        entries: (w.dataLayer ?? []).map((entry) =>
          Array.from(entry as ArrayLike<unknown>).map((value) => (value instanceof Date ? 'date' : value)),
        ),
      };
    });
    expect(layer.gtag).toBe('function');
    expect(layer.entries).toEqual([
      [
        'consent',
        'default',
        {
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          analytics_storage: 'denied',
        },
      ],
      [
        'consent',
        'update',
        {
          ad_storage: 'granted',
          ad_user_data: 'granted',
          ad_personalization: 'granted',
          analytics_storage: 'granted',
        },
      ],
      ['js', 'date'],
    ]);

    // Visitante que já aceitou: carrega sozinho, sem banner.
    await page.reload();
    await expect(banner).toBeHidden();
    await expect(page.locator('script[data-analytics]')).toHaveAttribute('src', ANALYTICS_URL);
    await expect.poll(() => requests.filter((url) => url === ANALYTICS_URL).length).toBe(2);
  });

  test('preferências no rodapé reabre o banner e recusar desliga o GTM', async ({ page }) => {
    const requests = await mockAnalytics(page);
    await page.goto('./');
    await page.locator('[data-consent-banner]').getByRole('button', { name: 'Aceitar' }).click();
    await expect.poll(() => requests.length).toBe(1);

    await page.evaluate(() => {
      document.cookie = '_ga=1; path=/';
      document.cookie = '__gads=1; path=/';
    });

    await page.locator('footer [data-consent-manage]').click();
    const banner = page.locator('[data-consent-banner]');
    await expect(banner).toBeVisible();

    // Marca a janela atual para esperar o recarregamento disparado ao revogar.
    await page.evaluate(() => {
      (window as unknown as { __beforeConsentReload?: boolean }).__beforeConsentReload = true;
    });
    await banner.getByRole('button', { name: 'Recusar' }).click();
    await page.waitForFunction(
      () => !(window as unknown as { __beforeConsentReload?: boolean }).__beforeConsentReload,
    );

    expect(await page.evaluate(() => localStorage.getItem('naferreira-consent'))).toBe('denied');
    await expect(page.locator('[data-consent-banner]')).toBeHidden();
    await expect(page.locator('footer [data-consent-manage]')).toBeVisible();
    await expect(page.locator('script[data-analytics]')).toHaveCount(0);
    expect(await page.evaluate(() => document.cookie)).not.toContain('_ga=');
    expect(await page.evaluate(() => document.cookie)).not.toContain('__gads=');
    expect(requests.length).toBe(1);
  });

  test('em inglês o banner fala inglês', async ({ page }) => {
    await mockGeo(page, 'US');
    const requests = await mockAnalytics(page);
    await page.goto('./en/');

    const banner = page.locator('[data-consent-banner]');
    await expect(banner).toBeVisible();
    await expect(banner).toContainText('Analytics and advertising cookies');
    await expect(banner.getByRole('link', { name: 'Privacy policy' })).toHaveAttribute(
      'href',
      '/en/privacy/',
    );
    await expect(banner.getByRole('button', { name: 'Accept' })).toBeVisible();
    await expect(banner.getByRole('button', { name: 'Decline' })).toBeVisible();
    await expect(page.locator('footer [data-consent-manage]')).toHaveText('Cookie preferences');
    expect(requests).toEqual([]);
  });

  test('o banner não cobre o chat nem gera rolagem horizontal', async ({ page }) => {
    await page.goto('./');

    const banner = page.locator('[data-consent-banner]');
    await expect(banner).toBeVisible();

    const toggle = page.locator('[data-chat-toggle]');
    await expect(toggle).toBeVisible();

    const bannerBox = await banner.boundingBox();
    const toggleBox = await toggle.boundingBox();
    expect(bannerBox).not.toBeNull();
    expect(toggleBox).not.toBeNull();
    expect(toggleBox!.y + toggleBox!.height).toBeLessThanOrEqual(bannerBox!.y);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
