// @ts-check
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://josuemartell.dev',

  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    // Spanish at /, English at /en/. No automatic redirect by browser language.
    routing: { prefixDefaultLocale: false },
  },

  markdown: {
    // Code colours come from CSS variables (see global.css), so they follow the light/dark theme.
    shikiConfig: { theme: 'css-variables', wrap: true },
  },

  integrations: [
    mdx(),
    sitemap({
      // Each page lists its other-language version (xhtml:link), matching the hreflang tags in <head>.
      i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } },
      filter: (page) => !/\/404\/?$/.test(new URL(page).pathname),
    }),
  ],
});