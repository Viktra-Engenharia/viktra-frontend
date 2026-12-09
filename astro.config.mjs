// @ts-check
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { site } from './src/data/site.ts';

const LANDING_PATH = '/energia-solar-sao-carlos/';
// QA only: WEBSITE_PREVIEW=1 builds the full website into dist/ without flipping site.websiteLive.
const websiteLive = site.websiteLive || process.env.WEBSITE_PREVIEW === '1';
// Pages that ship even before the institutional website launches (see site.websiteLive).
const LANDING_ONLY_KEEP = new Set(['energia-solar-sao-carlos', 'lp', 'privacidade', '404', 'robots.txt']);

/**
 * While site.websiteLive is false, production ships only the landing: every other route under src/pages
 * is deleted from dist/ after the build and / redirects to the landing (Cloudflare Pages _redirects).
 * Driven by the folder listing so pages added later are hidden too, without editing this list.
 * @type {import('astro').AstroIntegration}
 */
const landingOnly = {
  name: 'landing-only',
  hooks: {
    'astro:build:done': ({ dir }) => {
      if (websiteLive) return;
      const routes = readdirSync(new URL('./src/pages', import.meta.url))
        .map((entry) => entry.replace(/\.(astro|ts)$/, ''))
        .filter((name) => !LANDING_ONLY_KEEP.has(name));
      for (const name of routes) {
        rmSync(new URL(name === 'index' ? 'index.html' : name, dir), { recursive: true, force: true });
      }
      // 302, not 301: / becomes the institutional home page at website launch.
      writeFileSync(new URL('_redirects', dir), `/ ${LANDING_PATH} 302\n`);
    },
  },
};

/**
 * True when a collection folder has at least one entry that ships in production. Mirrors the page filters:
 * drafts never ship; obras also need image authorization. While a collection is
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
    (text) => /^autorizacaoImagem:\s*true\s*$/m.test(text),
  ) && '/obras/',
].filter(Boolean));

export default defineConfig({
  site: 'https://www.viktra.com.br', // Keep in sync with site.url in src/data/site.ts.
  trailingSlash: 'always',
  integrations: [
    landingOnly,
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        // Campaign variants under /lp/ are noindex and never belong in the sitemap.
        if (pathname.startsWith('/lp/')) return false;
        if (!websiteLive) return pathname === LANDING_PATH;
        return !emptySections.some((section) => pathname.startsWith(section));
      },
    }),
  ],
  // Small per-page CSS: inlining it removes a render-blocking request on mobile networks.
  build: { inlineStylesheets: 'always' },
});
