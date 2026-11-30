// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

/**
 * True when a collection folder has at least one entry that ships in production. Mirrors the page filters:
 * drafts never ship; obras also need image authorization and at least one photo. While a collection is
 * empty its index page renders an empty state with noindex, so it must stay out of the sitemap too.
 */
/**
 * @param {string} dir
 * @param {(text: string) => boolean} [isPublishable]
 */
function hasPublishedEntries(dir, isPublishable = () => true) {
  return readdirSync(new URL(dir, import.meta.url))
    .filter((file) => file.endsWith('.md'))
    .map((file) => readFileSync(new URL(`${dir}/${file}`, import.meta.url), 'utf8'))
    .some((text) => !/^draft:\s*true\s*$/m.test(text) && isPublishable(text));
}

/** @type {string[]} */
const emptySections = /** @type {string[]} */ ([
  !hasPublishedEntries('./src/content/blog') && '/blog/',
  !hasPublishedEntries(
    './src/content/obras',
    (text) => /^autorizacaoImagem:\s*true\s*$/m.test(text) && /^fotos:\s*\n\s+-/m.test(text),
  ) && '/obras/',
].filter(Boolean));

export default defineConfig({
  site: 'https://www.viktra.com.br', // Keep in sync with site.url in src/data/site.ts.
  integrations: [
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        // Campaign variants under /lp/ are noindex and never belong in the sitemap.
        if (pathname.startsWith('/lp/')) return false;
        return !emptySections.some((section) => pathname.startsWith(section));
      },
    }),
  ],
  // Small per-page CSS: inlining it removes a render-blocking request on mobile networks.
  build: { inlineStylesheets: 'always' },
});
