import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('**/geo', (route) => route.fulfill({ json: { country: 'BR' } }));
  await page.route('https://pagead2.googlesyndication.com/**', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: '' }),
  );
  await page.addInitScript(() => localStorage.setItem('naferreira-consent', 'denied'));
});

test.describe('portfólio', () => {
  test('lista os nove projetos com categoria', async ({ page }) => {
    await page.goto('./#portfolio');

    const cards = page.locator('[data-category]');
    await expect(cards).toHaveCount(9);
    await expect(page.locator('[data-category="real"]')).toHaveCount(2);
    await expect(page.locator('[data-category="demo"]')).toHaveCount(7);
    await expect(page.locator('[data-count]')).toHaveText('9 de 9 projetos');
  });

  test('filtra por uso real e por demonstração', async ({ page }) => {
    await page.goto('./#portfolio');

    await page.getByRole('button', { name: 'Uso real' }).click();
    await expect(page.locator('[data-category]:visible')).toHaveCount(2);
    await expect(page.locator('[data-count]')).toHaveText('2 de 9 projetos');

    await page.getByRole('button', { name: 'Demonstração' }).click();
    await expect(page.locator('[data-category]:visible')).toHaveCount(7);
    await expect(page.locator('[data-count]')).toHaveText('7 de 9 projetos');

    await page.getByRole('button', { name: 'Todos' }).click();
    await expect(page.locator('[data-category]:visible')).toHaveCount(9);
  });

  test('os filtros respondem por teclado e por setas', async ({ page }) => {
    await page.goto('./#portfolio');

    const filter = page.getByRole('button', { name: 'Uso real' });
    await filter.focus();
    await page.keyboard.press('Enter');
    await expect(filter).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-category]:visible')).toHaveCount(2);

    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('button', { name: 'Demonstração' })).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await expect(filter).toBeFocused();
  });

  test('cada moldura tem texto alternativo e tecnologias', async ({ page }) => {
    await page.goto('./#portfolio');

    const frames = page.locator('[data-category] img, [data-category] [role="img"]');
    await expect(frames).toHaveCount(9);

    for (let index = 0; index < 9; index += 1) {
      const frame = frames.nth(index);
      const label = (await frame.getAttribute('alt')) ?? (await frame.getAttribute('aria-label'));
      expect(label?.trim().length ?? 0).toBeGreaterThan(8);
    }

    await expect(page.locator('[data-category="real"]').first()).toContainText('Astro');
    await expect(page.locator('[data-category]').last()).toContainText('HTML5');

    // Anos informados: 2026 nos projetos novos, 2023 nos antigos (nada inventado).
    await expect(page.locator('[data-category="real"]').first()).toContainText('2026');
    await expect(page.locator('[data-category]').filter({ hasText: 'Clínica' })).toContainText('2026');
    await expect(page.locator('[data-category]').filter({ hasText: 'Moda Ora' })).toContainText('2023');
  });

  test('as imagens carregam sob demanda, em webp e na raiz do domínio', async ({ page }) => {
    await page.goto('./#portfolio');

    const images = page.locator('[data-category] img');
    await expect(images).toHaveCount(9);

    for (let index = 0; index < 9; index += 1) {
      const image = images.nth(index);
      await expect(image).toHaveAttribute('loading', 'lazy');

      const src = (await image.getAttribute('src')) ?? '';
      expect(src.startsWith('/')).toBe(true); // servida na raiz do domínio
      expect(src).toMatch(/(f=webp|\.webp)/); // servida em webp (dev usa /_image, build usa /_astro)
    }

    // Rola até o fim da grade: nenhuma imagem pode ficar quebrada.
    await page.locator('[data-category]').last().scrollIntoViewIfNeeded();
    await page.waitForFunction(() => {
      const loaded = Array.from(document.querySelectorAll<HTMLImageElement>('[data-category] img'));
      return loaded.length === 9 && loaded.every((img) => img.complete && img.naturalWidth > 0);
    });
  });

  test('as etiquetas dizem "Em uso real" e "Demonstração"', async ({ page }) => {
    await page.goto('./#portfolio');
    await expect(page.locator('[data-category="real"]').first()).toContainText('Em uso real');
    await expect(page.locator('[data-category="demo"]').first()).toContainText('Demonstração');
  });

  test('todo projeto abre o site publicado em nova aba', async ({ page }) => {
    await page.goto('./#portfolio');

    const links = page.locator('[data-category] a');
    await expect(links).toHaveCount(9);

    const hrefs: string[] = [];
    for (let index = 0; index < 9; index += 1) {
      const link = links.nth(index);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
      await expect(link).toHaveAttribute('rel', /noreferrer/);
      hrefs.push((await link.getAttribute('href')) ?? '');
    }

    expect(hrefs).toContain('https://ramoscountry.com.br');
    expect(hrefs).toContain('https://naferreira.github.io/oldschool-barbershop/');
    expect(hrefs.every((href) => href.startsWith('https://'))).toBe(true);
  });

  test('o cartão do Aprenser credita o layout original', async ({ page }) => {
    await page.goto('./#portfolio');
    await expect(page.locator('[data-category]').filter({ hasText: 'Aprenser' })).toContainText('Serliv');
  });

  test('a grade não estoura a largura', async ({ page }) => {
    await page.goto('./#portfolio');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
