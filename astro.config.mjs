// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages serve o site em subcaminho: https://naferreira.github.io/naferreira_main/
  site: 'https://naferreira.github.io',
  base: '/naferreira_main',
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()]
  }
});
