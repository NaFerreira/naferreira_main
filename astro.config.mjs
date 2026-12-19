// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

const site = 'https://naferreira.com.br';

// Cada par PT/EN tem slugs próprios; o mapa abaixo declara as alternativas no sitemap.
const alternates = {
  '/': ['/', '/en/'],
  '/sobre/': ['/sobre/', '/en/about/'],
  '/contato/': ['/contato/', '/en/contact/'],
  '/privacidade/': ['/privacidade/', '/en/privacy/'],
};
const alternateLinks = new Map();
for (const [pt, en] of Object.values(alternates)) {
  const ptUrl = new URL(pt, site).href;
  const enUrl = new URL(en, site).href;
  const links = [
    { hreflang: 'pt-BR', url: ptUrl },
    { hreflang: 'en', url: enUrl },
    { hreflang: 'x-default', url: ptUrl },
  ];
  alternateLinks.set(ptUrl, links);
  alternateLinks.set(enUrl, links);
}

// https://astro.build/config
export default defineConfig({
  // Domínio próprio no GitHub Pages: https://naferreira.com.br
  site,
  integrations: [
    react(),
    sitemap({
      // A página 404 não entra no sitemap.
      filter: (page) => !page.endsWith('/404/'),
      serialize(item) {
        const links = alternateLinks.get(item.url);
        if (links) item.links = links;
        return item;
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});
