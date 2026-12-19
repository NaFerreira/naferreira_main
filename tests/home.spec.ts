import { expect, test, type Page } from '@playwright/test';

const externalHosts = ['wa.me', 'fonts.googleapis.com', 'fonts.gstatic.com'];
const GEO_URL = '**/geo';

/** Simula o país devolvido pelo Worker no /geo. */
async function mockGeo(page: Page, country: string | null) {
  await page.unroute(GEO_URL);
  await page.route(GEO_URL, (route) => route.fulfill({ json: { country } }));
}

test.beforeEach(async ({ page }) => {
  await mockGeo(page, 'BR');
  // O snippet do AdSense vem no head; os testes não chamam o Google de verdade.
  await page.route('https://pagead2.googlesyndication.com/**', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: '' }),
  );
  // O banner de cookies tem testes próprios em consent.spec.ts.
  await page.addInitScript(() => localStorage.setItem('naferreira-consent', 'denied'));
});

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
    expect(canonical).toBe('https://naferreira.com.br/');
    await expect(page.locator('link[hreflang="en"]')).toHaveAttribute(
      'href',
      'https://naferreira.com.br/en/',
    );

    expect(problems).toEqual([]);
  });

  test('declara o snippet do AdSense no head', async ({ page }) => {
    await page.goto('./');

    const snippet = page.locator('head script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]');
    await expect(snippet).toHaveCount(1);
    await expect(snippet).toHaveAttribute(
      'src',
      'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7389204852523305',
    );
    await expect(snippet).toHaveAttribute('async', '');
    await expect(snippet).toHaveAttribute('crossorigin', 'anonymous');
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

  test('rodapé traz o perfil no Workana em nova aba', async ({ page }) => {
    await page.goto('./');

    const link = page.locator('footer').getByRole('link', { name: 'Workana', exact: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute(
      'href',
      'https://www.workana.com/freelancer/147fec7856ff7e9a70fc7f3f2cc11895',
    );
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
    await expect(link).toHaveAttribute('rel', /noreferrer/);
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
    await mockGeo(page, 'US');
    const problems = watchProblems(page);
    await page.goto('./en/');

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Websites built');
    await expect(page.locator('link[hreflang="pt-BR"]')).toHaveAttribute(
      'href',
      'https://naferreira.com.br/',
    );
    await expect(page.locator('#chatbot')).toContainText('Cloudflare Workers');
    await expect(page.locator('#chatbot').getByRole('link', { name: /See the PageSpeed report/ })).toBeVisible();
    await expect(page.locator('footer').getByRole('link', { name: 'Workana', exact: true })).toHaveAttribute(
      'href',
      'https://www.workana.com/freelancer/147fec7856ff7e9a70fc7f3f2cc11895',
    );

    expect(problems).toEqual([]);
  });

  test('troca de idioma preserva a seção atual', async ({ page }) => {
    await page.goto('./#servicos');
    await page.locator('header a[href$="/en/"][data-keep-hash]').click();
    await expect(page).toHaveURL(/\/en\/#servicos$/);
    await expect(page.locator('#servicos')).toBeInViewport();
  });
});

test.describe('idioma por região', () => {
  test('visitante do Brasil em /en/ vai para o português', async ({ page, baseURL }) => {
    await mockGeo(page, 'BR');
    await page.goto('./en/');
    await expect(page).toHaveURL(baseURL!);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  });

  test('visitante de Portugal em /en/ vai para o português', async ({ page, baseURL }) => {
    await mockGeo(page, 'PT');
    await page.goto('./en/');
    await expect(page).toHaveURL(baseURL!);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  });

  test('visitante de outro país em / vai para o inglês', async ({ page, baseURL }) => {
    await mockGeo(page, 'US');
    await page.goto('./');
    await expect(page).toHaveURL(`${baseURL}en/`);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('o redirecionamento mantém a âncora', async ({ page }) => {
    await mockGeo(page, 'US');
    await page.goto('./#portfolio');
    await expect(page).toHaveURL(/\/en\/#portfolio$/);
  });

  test('país desconhecido ou bot não redireciona', async ({ page }) => {
    await mockGeo(page, null);
    await page.goto('./en/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).toHaveURL(/\/en\/$/);
  });

  test('escolha manual da bandeira vence a região e fica guardada', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('naferreira-lang', 'pt'));
    await mockGeo(page, 'US');
    await page.goto('./en/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).toHaveURL(/\/en\/$/);
  });

  test('clicar em EN grava a escolha e não volta para o PT', async ({ page }) => {
    await mockGeo(page, 'BR');
    await page.goto('./');
    await page.locator('header a[data-lang-choice="en"]').click();
    await expect(page).toHaveURL(/\/en\/$/);
    expect(await page.evaluate(() => localStorage.getItem('naferreira-lang'))).toBe('en');
    await page.reload();
    await expect(page).toHaveURL(/\/en\/$/);
  });
});

test.describe('chat do site', () => {
  test('fica visível com nome acessível e painel fechado', async ({ page }) => {
    await page.goto('./');

    const toggle = page.locator('[data-chat-toggle]');
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#chat-panel')).toBeHidden();
  });

  test('abre com saudação, sugestões e link de WhatsApp', async ({ page }) => {
    await page.goto('./');

    const toggle = page.locator('[data-chat-toggle]');
    await toggle.click();

    const panel = page.locator('#chat-panel');
    await expect(panel).toBeVisible();
    await expect(panel.getByRole('heading', { name: 'Assistente do site' })).toBeVisible();
    await expect(panel).toContainText('Posso responder sobre os serviços');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(toggle).toHaveAccessibleName('Fechar o chat');
    await expect(panel.getByRole('button', { name: 'Quanto custa um site?' })).toBeVisible();
    await expect(panel.getByRole('button', { name: 'Onde o site fica hospedado?' })).toBeVisible();
    await expect(panel.getByRole('button', { name: 'Quem é você?' })).toBeVisible();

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

    await page.locator('[data-chat-toggle]').click();
    await expect(page.locator('#chat-panel')).toBeVisible();

    await page.locator('#conteudo').click({ position: { x: 10, y: 10 } });
    await expect(page.locator('#chat-panel')).toBeHidden();
  });

  test('a sugestão preenche o campo e o envio mostra a resposta', async ({ page }) => {
    const requests: Array<{ message?: string; lang?: string }> = [];

    await page.route('https://chat.test/chat', async (route) => {
      requests.push(route.request().postDataJSON());
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ reply: 'Resposta simulada do assistente.', lang: 'pt-BR' }),
      });
    });

    await page.goto('./');
    await page.locator('[data-chat-toggle]').click();

    // O endpoint só é lido na hora do envio, então dá para apontar para o mock.
    await page.locator('#chat-panel').evaluate((panel) => {
      (panel as HTMLElement).dataset.endpoint = 'https://chat.test/chat';
    });

    await page.getByRole('button', { name: 'Quais tecnologias você usa?' }).click();
    const input = page.locator('[data-chat-input]');
    await expect(input).toHaveValue('Quais tecnologias você usa?');
    await expect(page.locator('[data-chat-counter]')).toContainText('27 de 600');

    await page.locator('[data-chat-send]').click();

    await expect(page.locator('[data-chat-log]')).toContainText('Resposta simulada do assistente.');
    await expect(page.locator('[data-chat-log]')).toContainText('Quais tecnologias você usa?');
    await expect(input).toHaveValue('');
    await expect(page.locator('[data-chat-suggestions]')).toBeVisible();

    // A pergunta usada fica marcada e as sugestões aparecem lado a lado.
    const used = page.locator('[data-chat-suggestions] [data-suggestion="Quais tecnologias você usa?"]');
    await expect(used).toHaveAttribute('data-used', 'true');
    const untouched = page.locator('[data-chat-suggestions] [data-suggestion="Quanto custa um site?"]');
    await expect(untouched).not.toHaveAttribute('data-used', 'true');
    const columns = await page
      .locator('[data-chat-suggestions] ul')
      .evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(' ').length);
    expect(columns).toBe(2);
    const usedBackground = await used.evaluate((element) => getComputedStyle(element).backgroundColor);
    const untouchedBackground = await untouched.evaluate(
      (element) => getComputedStyle(element).backgroundColor,
    );
    expect(usedBackground).not.toBe(untouchedBackground);

    expect(requests).toEqual([{ message: 'Quais tecnologias você usa?', lang: 'pt-BR' }]);
  });

  test('as sugestões voltam depois de cada resposta e somem ao escolher todas', async ({ page }) => {
    await page.route('https://chat.test/chat', (route) =>
      route.fulfill({ json: { reply: 'Resposta simulada.', lang: 'pt-BR' } }),
    );

    await page.goto('./');
    await page.locator('[data-chat-toggle]').click();
    await page.locator('#chat-panel').evaluate((panel) => {
      (panel as HTMLElement).dataset.endpoint = 'https://chat.test/chat';
    });

    const log = page.locator('[data-chat-log]');
    const suggestions = page.locator('[data-chat-suggestions]');
    const questions = [
      'Quanto custa um site?',
      'Quais tecnologias você usa?',
      'O site funciona no celular?',
      'Onde o site fica hospedado?',
      'Quem é você?',
    ];

    for (let index = 0; index < questions.length; index += 1) {
      await page.getByRole('button', { name: questions[index] }).click();
      await page.locator('[data-chat-send]').click();
      await expect(log.locator('p').filter({ hasText: 'Resposta simulada.' })).toHaveCount(index + 1);

      if (index < questions.length - 1) {
        await expect(suggestions).toBeVisible();
        const isLast = await log.evaluate(
          (element) => element.lastElementChild?.hasAttribute('data-chat-suggestions') ?? false,
        );
        expect(isLast).toBe(true);
      } else {
        await expect(suggestions).toBeHidden();
      }
    }

    // Com todas escolhidas, nem a pergunta manual oferece o FAQ.
    await page.locator('[data-chat-input]').fill('Você atende fora de Barretos?');
    await page.locator('[data-chat-send]').click();
    await expect(log.locator('p').filter({ hasText: 'Resposta simulada.' })).toHaveCount(questions.length + 1);
    await expect(page.getByRole('button', { name: 'Gostaria de ver o FAQ novamente?' })).toHaveCount(0);
    await expect(suggestions).toBeHidden();
  });

  test('pergunta digitada manualmente oferece "Gostaria de ver o FAQ novamente?"', async ({ page }) => {
    await page.route('https://chat.test/chat', (route) =>
      route.fulfill({ json: { reply: 'Resposta manual.', lang: 'pt-BR' } }),
    );

    await page.goto('./');
    await page.locator('[data-chat-toggle]').click();
    await page.locator('#chat-panel').evaluate((panel) => {
      (panel as HTMLElement).dataset.endpoint = 'https://chat.test/chat';
    });

    const log = page.locator('[data-chat-log]');
    const suggestions = page.locator('[data-chat-suggestions]');
    await page.locator('[data-chat-input]').fill('Você atende fora de Barretos?');
    await page.locator('[data-chat-send]').click();

    await expect(log).toContainText('Resposta manual.');
    const again = page.getByRole('button', { name: 'Gostaria de ver o FAQ novamente?' });
    await expect(again).toBeVisible();
    await expect(suggestions).toBeHidden();

    await again.click();
    await expect(suggestions).toBeVisible();
    await expect(again).toHaveCount(0);
  });

  test('resposta que cita WhatsApp ganha um botão quando a pessoa pede contato', async ({ page }) => {
    await page.route('https://chat.test/chat', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          reply: 'Você fala direto comigo pelo WhatsApp ou pelo e-mail naferreira.dev@gmail.com.',
          lang: 'pt-BR',
        }),
      }),
    );

    await page.goto('./');
    await page.locator('[data-chat-toggle]').click();
    await page.locator('#chat-panel').evaluate((panel) => {
      (panel as HTMLElement).dataset.endpoint = 'https://chat.test/chat';
    });

    await page.locator('[data-chat-input]').fill('Como funciona o atendimento?');
    await page.locator('[data-chat-send]').click();

    const cta = page.locator('#chat-panel').getByRole('link', { name: 'Falar no WhatsApp' });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute('href', /^https:\/\/wa\.me\/5517988362839/);
    await expect(cta).toHaveAttribute('target', '_blank');
    await expect(cta).toHaveAttribute('rel', /noopener/);
    await expect(cta).toHaveAttribute('rel', /noreferrer/);
    await expect(cta).toHaveCount(1);
  });

  test('resposta que cita WhatsApp sem pedido de contato não mostra o botão', async ({ page }) => {
    await page.route('https://chat.test/chat', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          reply: 'O valor depende do escopo. Fala comigo no WhatsApp que eu passo o orçamento.',
          lang: 'pt-BR',
        }),
      }),
    );

    await page.goto('./');
    await page.locator('[data-chat-toggle]').click();
    await page.locator('#chat-panel').evaluate((panel) => {
      (panel as HTMLElement).dataset.endpoint = 'https://chat.test/chat';
    });

    await page.locator('[data-chat-input]').fill('Quanto custa um site?');
    await page.locator('[data-chat-send]').click();

    await expect(page.locator('[data-chat-log]')).toContainText('O valor depende do escopo.');
    await expect(page.locator('#chat-panel').getByRole('link', { name: 'Falar no WhatsApp' })).toHaveCount(0);
  });

  test('sem endpoint publicado avisa e oferece o WhatsApp', async ({ page }) => {
    await page.goto('./');
    await page.locator('[data-chat-toggle]').click();

    // Simula o endpoint ausente (como era antes do deploy do Worker).
    await page.locator('#chat-panel').evaluate((panel) => {
      (panel as HTMLElement).dataset.endpoint = '';
    });

    await page.locator('[data-chat-input]').fill('Qual é o contato pelo WhatsApp?');
    await page.keyboard.press('Enter');

    const panel = page.locator('#chat-panel');
    await expect(panel).toContainText('O assistente está em aperfeiçoamento.');
    const cta = panel.getByRole('link', { name: 'Falar no WhatsApp' });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute('href', /^https:\/\/wa\.me\/5517988362839/);
  });

  test('limite de uso mostra aviso e botão de tentar de novo', async ({ page }) => {
    await page.route('https://chat.test/chat', (route) =>
      route.fulfill({
        status: 429,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'rate_limited' }),
      }),
    );

    await page.goto('./');
    await page.locator('[data-chat-toggle]').click();
    await page.locator('#chat-panel').evaluate((panel) => {
      (panel as HTMLElement).dataset.endpoint = 'https://chat.test/chat';
    });

    await page.locator('[data-chat-input]').fill('Quanto custa um site?');
    await page.locator('[data-chat-send]').click();

    const panel = page.locator('#chat-panel');
    await expect(panel).toContainText('Muitas perguntas em pouco tempo.');
    await expect(panel.getByRole('button', { name: 'Tentar de novo' })).toBeVisible();
  });

  test('a seção #chatbot abre o mesmo painel', async ({ page }) => {
    await page.goto('./');

    await expect(page.locator('#chatbot')).toHaveCount(1);
    await page.locator('#chatbot').getByRole('button', { name: 'Abrir o chat' }).click();
    await expect(page.locator('#chat-panel')).toBeVisible();
  });

  test('a seção #chatbot mostra o resultado do Ramos Country e a stack em Cloudflare', async ({ page }) => {
    await page.goto('./#chatbot');

    const section = page.locator('#chatbot');
    const report = section.getByRole('link', { name: /Ver relatório do PageSpeed/ });
    await expect(report).toBeVisible();
    await expect(report).toHaveAttribute(
      'href',
      'https://pagespeed.web.dev/analysis/https-ramoscountry-com-br/pv7rf940xbypeg2w3i9ghr?form_factor=desktop',
    );
    await expect(report).toHaveAttribute('target', '_blank');
    await expect(report).toHaveAttribute('rel', /noopener/);
    await expect(report).toHaveAttribute('rel', /noreferrer/);

    await expect(section).toContainText('Desktop · 03/12/2026');
    await expect(section).toContainText('100 em Desempenho, Acessibilidade, Práticas recomendadas e SEO.');
    await expect(section).toContainText('Chat e detecção de idioma rodam em Cloudflare Workers. IA com Google Gemini.');

    const image = section.getByRole('img', { name: /PageSpeed Insights do Ramos Country/ });
    await image.scrollIntoViewIfNeeded();
    await expect(image).toBeVisible();
    await expect
      .poll(() =>
        image.evaluate((element) => {
          const img = element as HTMLImageElement;
          return img.complete && img.naturalWidth > 0;
        }),
      )
      .toBe(true);
  });

  test('no idioma inglês o painel fala inglês', async ({ page }) => {
    await mockGeo(page, 'US');
    await page.goto('./en/');
    await page.locator('[data-chat-toggle]').click();

    const panel = page.locator('#chat-panel');
    await expect(panel.getByRole('heading', { name: 'Site assistant' })).toBeVisible();
    await expect(panel.getByRole('button', { name: 'How much does a website cost?' })).toBeVisible();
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
