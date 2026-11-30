// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.viktra.com.br', // Keep in sync with site.url in src/data/site.ts.
  integrations: [sitemap()],
  // Single-page site: inlining the (small) CSS removes a render-blocking request on mobile networks.
  build: { inlineStylesheets: 'always' },
});
