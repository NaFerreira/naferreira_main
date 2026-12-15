import { expect, test, type Page } from '@playwright/test';

const externalHosts = ['wa.me', 'fonts.googleapis.com', 'fonts.gstatic.com'];

function watchProblems(page: Page) {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(`erro de script: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`console: ${message.text()}`);
  });
  page.on('requestfailed', (request) => {
    const url = request.url();
    if (!externalHosts.some((host) => url.includes(host))) {
      problems.push(`requisição falhou: ${url}`);
    }
  });
  return problems;
}

test.describe('página em português', () => {
  test('abre com título, idioma e canônicos corretos', async ({ page }) => {
    const problems = watchProblems(page);
    await page.goto('./');

    await expect(page).toHaveTitle(/naferreira/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Sites que vendem');

    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toContain('/naferreira_main/');
    await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', /\/en\/$/);

    expect(problems).toEqual([]);
  });

  test('o seletor de idioma mostra bandeira e nome acessível', async ({ page }) => {
    await page.goto('./');

    const pt = page.getByRole('link', { name: 'Português' });
    const en = page.getByRole('link', { name: 'English' });

    await expect(pt).toHaveAttribute('aria-current', 'true');
    await expect(pt.locator('svg')).toHaveAttribute('aria-hidden', 'true');
    await expect(en).toHaveAttribute('hreflang', 'en');
    await expect(en.locator('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  test('navega pelas âncoras existentes', async ({ page, viewport }) => {
    await page.goto('./');

    for (const id of ['inicio', 'servicos', 'seo']) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }

    if ((viewport?.width ?? 0) < 768) {
      await page.locator('header details summary').click();
    }

    await page.locator('header a[href*="#servicos"]:visible').first().click();
    await expect(page).toHaveURL(/#servicos$/);
    await expect(page.locator('#servicos')).toBeInViewport();
  });

  test('links de WhatsApp abrem em nova aba com segurança', async ({ page }) => {
    await page.goto('./');

    const links = page.locator('a[href^="https://wa.me/"]');
    const total = await links.count();
    expect(total).toBeGreaterThan(0);

    for (let index = 0; index < total; index += 1) {
      const link = links.nth(index);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
      await expect(link).toHaveAttribute('rel', /noreferrer/);
    }
  });

  test('atalho de conteúdo é o primeiro foco', async ({ page }) => {
    await page.goto('./');
    await page.keyboard.press('Tab');
    await expect(page.locator('a.skip-link')).toBeFocused();
  });

  test('não gera rolagem horizontal', async ({ page }) => {
    await page.goto('./');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test('o cabeçalho fica no topo depois de rolar', async ({ page }) => {
    await page.goto('./');
    await page.mouse.wheel(0, 1200);
    await page.waitForTimeout(200);

    const header = page.getByRole('banner');
    const top = await header.evaluate((el) => el.getBoundingClientRect().top);
    expect(top).toBeLessThanOrEqual(1);
    await expect(header).toBeInViewport();
  });

  test('a frase de SEO termina de acender antes de sair da tela', async ({ page }) => {
    await page.goto('./#seo');

    await page.waitForFunction(() => {
      const words = Array.from(document.querySelectorAll('.statement-word'));
      return words.length > 0 && words.every((word) => word.classList.contains('is-lit'));
    });
  });
});

test.describe('versão em inglês', () => {
  test('serve o conteúdo traduzido', async ({ page }) => {
    const problems = watchProblems(page);
    await page.goto('./en/');

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Websites built');
    await expect(page.locator('link[hreflang="pt-BR"]')).toHaveAttribute('href', /naferreira_main\/$/);

    expect(problems).toEqual([]);
  });

  test('troca de idioma preserva a seção atual', async ({ page }) => {
    await page.goto('./#servicos');
    await page.locator('header a[href$="/en/"][data-keep-hash]').click();
    await expect(page).toHaveURL(/\/en\/#servicos$/);
    await expect(page.locator('#servicos')).toBeInViewport();
  });
});

test.describe('atalho do chat (placeholder)', () => {
  test('fica visível com nome acessível e painel fechado', async ({ page }) => {
    await page.goto('./');

    const toggle = page.getByRole('button', { name: 'Abrir o chat' });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#chat-panel')).toBeHidden();
  });

  test('abre o aviso de "em breve" e fecha com Esc devolvendo o foco', async ({ page }) => {
    await page.goto('./');

    const toggle = page.locator('[data-chat-toggle]');
    await toggle.click();

    const panel = page.locator('#chat-panel');
    await expect(panel).toBeVisible();
    await expect(panel).toContainText('Chat em breve');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(toggle).toHaveAccessibleName('Fechar o chat');

    const link = panel.getByRole('link', { name: /WhatsApp/ });
    await expect(link).toHaveAttribute('href', /^https:\/\/wa\.me\//);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
    await expect(link).toHaveAttribute('rel', /noreferrer/);

    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(toggle).toBeFocused();
  });

  test('fecha ao clicar fora do painel', async ({ page }) => {
    await page.goto('./');

    await page.getByRole('button', { name: 'Abrir o chat' }).click();
    await expect(page.locator('#chat-panel')).toBeVisible();

    await page.locator('#conteudo').click({ position: { x: 10, y: 10 } });
    await expect(page.locator('#chat-panel')).toBeHidden();
  });
});

test.describe('menu mobile', () => {
  test('abre e fecha por teclado', async ({ page, viewport }) => {
    test.skip((viewport?.width ?? 0) >= 768, 'menu só aparece no celular');
    await page.goto('./');

    const menu = page.locator('header details');
    const summary = menu.locator('summary');

    await expect(menu).not.toHaveAttribute('open', '');

    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(menu).toHaveAttribute('open', '');

    await page.keyboard.press('Enter');
    await expect(menu).not.toHaveAttribute('open', '');
  });

  test('o botão tem nome acessível e fecha ao escolher um destino', async ({ page, viewport }) => {
    test.skip((viewport?.width ?? 0) >= 768, 'menu só aparece no celular');
    await page.goto('./');

    const menu = page.locator('header details');
    await expect(menu.locator('summary')).toHaveAccessibleName('Menu');

    await menu.locator('summary').click();
    await expect(menu).toHaveAttribute('open', '');

    await menu.getByRole('link', { name: 'Serviços' }).click();
    await expect(menu).not.toHaveAttribute('open', '');
    await expect(page).toHaveURL(/#servicos$/);
  });

  test('Esc fecha o menu e devolve o foco ao botão', async ({ page, viewport }) => {
    test.skip((viewport?.width ?? 0) >= 768, 'menu só aparece no celular');
    await page.goto('./');

    const menu = page.locator('header details');
    await menu.locator('summary').click();
    await expect(menu).toHaveAttribute('open', '');

    await page.keyboard.press('Escape');
    await expect(menu).not.toHaveAttribute('open', '');
    await expect(menu.locator('summary')).toBeFocused();
  });
});
