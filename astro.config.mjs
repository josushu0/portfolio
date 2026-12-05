// @ts-check
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://josuemartell.dev',

  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    // English at /, Spanish at /es/. No automatic redirect by browser language.
    routing: { prefixDefaultLocale: false },
  },

  markdown: {
    // Code colours come from CSS variables (see global.css), so they follow the light/dark theme.
    shikiConfig: { theme: 'css-variables', wrap: true },
  },

  integrations: [mdx()],
});