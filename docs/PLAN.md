# Build plan: "Obra em campo" landing, then the website

Rebuilt 2026-11-30 from the original planning prompt (the first plan was lost in a `/clear`). Keep this file
current: tick a step when it's committed, and record decisions in `CLAUDE.md` / `AGENTS.md`, not here.

Sources and precedence: user → `docs/BRIEFING-LANDING-VIKTRA.md` (content, structure, legal) →
`docs/design/DESIGN.md` (look) → `docs/design/reference/` (visual only, placeholder content).

## Workflow for every step

1. Read the matching part of DESIGN.md and open the reference in the browser.
2. Post a short plan for the step and wait for an OK.
3. Build mobile-first. Use tokens only (no raw hex), keep contrast per DESIGN §3, and use inset focus on clipped elements.
4. Run `npm run build` (+ `npx astro check`), then check at 390 and 1440px (and 320/768/1024 when the layout changes).
5. Report in a few lines what changed, why, deviations from DESIGN/reference and the `TODO(conteudo)` list.
6. Commit (Conventional Commits) and wait for an OK before the next step.

## Landing page (order of DESIGN §10, adapted to recorded decisions)

Band rhythm: orange hero → paper → paper → navy → paper → orange → navy footer.

| # | Step | Status | Notes |
|---|---|---|---|
| 1 | Foundation: tokens, fonts, bands/shapes/buttons in `global.css`, BaseLayout SEO, `src/data/` | ✅ `fc592f0` | Stats bar hidden until `stats.ts` has confirmed numbers |
| 2 | Nav + Hero (orange, hatch, V-cut, reveal) + full-height sections | ✅ `f7998da` | |
| 3 | Calculator (paper band, navy panel, results as ranges, WhatsApp CTA with inputs) | ✅ | No "Fio B" note (decision); params stay in `calculator.ts` |
| 4 | Como funciona (`HowItWorks`): decorative steps marquee + ordered list, outlined numerals, deadline chips | ✅ | Lead times are TODO until Viktra confirms |
| 5 | Prova social (`Depoimentos` → `SocialProof`): project tiles + testimonials | ✅ | Renders in production only once `projects.ts`/`testimonials.ts` have publishable items; dev shows TODO slots |
| 6 | Garantia e pós-venda (`AfterSales`, navy, service-tile style) + credibility block + "também fazemos" row | ✅ | Warranty tile filled with confirmed terms (2026-11-30); founder photos published |
| 7 | FAQ (`<details>`, triangle marker, hairlines) + `FAQPage` JSON-LD | ✅ | Paper band, split layout from 960px with sticky CTA; unanswered items dev-only |
| 8 | CTA final (`FinalCta`, orange, V-notch, centred) + offer banner if `offer.ts` has a valid offer | ✅ | No lead form (decision); contact block removed, its data returns in the Footer (step 9) |
| 9 | Footer (navy, 4 columns from `site.ts`) | ✅ | No blog/social links yet; restores CNPJ, CREA-SP, address and white logo |
| 10 | Landing QA: Lighthouse mobile ≥ 95, LCP < 2.5s, CLS ≈ 0, keyboard pass, Instagram in-app browser, 320–1440px | ✅ automated | Lighthouse 99/100/100 (SEO 69 = intended noindex), LCP 2.0s; Instagram in-app test pending on a real phone after deploy |

| 11 | Launch on www.viktra.com.br (landing only, `site.websiteLive: false`) | ✅ 2026-12-02 `bd9b068` | DNS moved Hostnet → Cloudflare; apex 301 → www; `/` 302 → landing; indexing on. Pending: Instagram in-app test, Lighthouse on live URL, Search Console + sitemap |

Dropped from DESIGN §10 by decision: sticky mobile CTA, lead form, "Fio B incluso" note.

## Website (approved 2026-11-30; multi-page, SEO-first)

Routes: `/` home · `/sobre/` · `/servicos/` + `[slug]` · `/obras/` + `[slug]` · `/blog/` + `[slug]` + `categoria/[tag]` ·
`/contato/` · landing moved to `/energia-solar-sao-carlos/` (Instagram bio points here). Hosting: Cloudflare Pages.

| # | Step | Status | Notes |
|---|---|---|---|
| W1 | `SiteLayout` shell (header/nav, Footer, `CtaBand`) | ✅ | |
| W2 | SEO kit: `JsonLd.astro`, breadcrumbs, BaseLayout → `Seo.astro` (dist diff), sitemap filter | ✅ | |
| W3 | Landing moved to `/energia-solar-sao-carlos/`, placeholder home | ✅ | |
| W4 | Service content (`src/content/servicos/*.md`) + schema | ✅ | |
| W5 | Serviços index + detail pages | ✅ | |
| W6 | Sobre | ✅ | Simplified 2026-12-01: sales intro + WhatsApp CTA, founders cut-out with credentials beside it; values block cut |
| W7 | Obras index (authorized only) | ✅ | Simplified 2026-12-01: photo + geração mensal + economia anual per obra; no detail pages |
| W8 | Blog index, tag pages, article page + reusable post template (no real posts yet) | ✅ | |
| W9 | Contato | ✅ | |
| W10 | Home (reference `index.html`) | ✅ | |
| W12 | QA: headings, metadata, JSON-LD, links, Lighthouse | ✅ automated | 1 h1 per page, valid JSON-LD, no broken links, no overflow at 375/1440. Lighthouse mobile 100/100/100/69 on /, sobre, servicos/energia-solar, blog, contato (SEO = intended noindex), LCP 1.4–1.9s, CLS 0. Empty sections left out of the sitemap |
| W13 | Website launch: set `site.websiteLive: true` (restores pages, sitemap, `/` home; drops the `/` redirect) | | |
| — | 301 redirects from the old site (`public/_redirects`, Cloudflare) | | Needs old URL list |

## Website v2 (approved 2026-12-09; branch `feat/website-v2`, merge only when everything is ready)

Goal: finish the institutional site (generalist, not solar-only) and stop redirecting `/` to the landing.
**Deploy/launch only when the user says so explicitly** (W13 / WP F). Agents never commit; the orchestrator does.

Decisions (2026-12-09): home hero has no WhatsApp button (two buttons to sections, motto "Engenharia em Energia"); final
`CtaBand` stays after the blog; solar service page targets service intent ("instalação de energia solar",
SP region, own FAQ questions, self-canonical), the landing keeps "energia solar em São Carlos" + simulator;
one reusable `Calculator` whose logic depends on a `kind` prop (`solar` | `carregador` | `boiler`); missing photos
render a solid red `PhotoPlaceholder` ("PLACEHOLDER", must not ship); Google Maps iframe always visible (lazy-loaded).

Home order: banner → O que fazemos → Sobre nós → Obras → Blog (+ final CtaBand).
Service page order: banner CTA → calculator → explanation (like "como funciona") → mini FAQ.

| # | Work package | Owner files | Status |
|---|---|---|---|
| 0 | Shared contracts: `servicos` schema (`imagem`, `faq`, `etapas`), `site.motto`, new `CtaLocation`s, `PhotoPlaceholder` + `--c-placeholder` | `content.config.ts`, `data/site.ts`, `global.css`, `components/PhotoPlaceholder.astro` | ✅ |
| A | Google Maps embed on `/contato/` (+ privacy page line) | `contato.astro`, `components/MapEmbed.astro`, `privacidade.astro` | ✅ |
| B | Home reorder, generalist banner, service cards with photo | `pages/index.astro`, `servicos/ServiceTile.astro` | ✅ |
| C | Sobre: history, differentiators, mission/vision/values | `pages/sobre.astro`, `data/institucional.ts` | ✅ text draft pending approval |
| D | Obras by service + optional depoimentos (layout pending approval) | `obras/index.astro`, `obras/ObraTile.astro`, obras schema | ✅ |
| E1 | Generic `HowItWorks` + `Faq` (props), landing output unchanged | `HowItWorks.astro`, `Faq.astro` | ✅ |
| E2 | Generic `Calculator` with `kind` | `Calculator.astro`, `data/calculators/*`, `lib/calculator*.ts` | ✅ carregador/boiler params pending engineer |
| E3 | Service template + migrate the 3 `.md` files | `servicos/[slug].astro`, `content/servicos/*.md` | ✅ |
| F | QA + launch (`websiteLive: true`) — only on explicit user order | `site.ts`, docs | |

Gates for every package: `npm run build`, `npx astro check`, 390/1440px check, one `<h1>` per page, landing `dist/` unchanged
unless the package is meant to change it, no `TODO(conteudo)` / `PLACEHOLDER` leaking at launch.

## Risks

- `clip-path` hides focus outlines: use inset outlines everywhere something is clipped.
- 100svh sections and V-cuts on short or very wide screens: check 320px and 1440px every time.
- Fonts and the hero reveal can affect LCP/CLS: re-run Lighthouse at step 10.
- Placeholder content leaking into production: dev-only gates plus a `TODO(conteudo)` grep before release.

## Open questions (briefing §13 + CLAUDE.md)

- Real offer (bonus, end date, rules)
- Traffic: organic bio/Stories only, or ads too?
- Calculator parameters: tariffs per utility (SP/GO), sun hours, price per kWp, financing
- Social proof: number of installations, kWp, cities, years in business, authorised testimonials, photos, Google reviews
- Company data: legal name, one or two WhatsApp numbers, opening hours, response time
- Lead destination and who replies
- Segments: residential only, or commercial/rural too?
- Final fonts (Oswald/Montserrat?), SVG logo, domain/hosting, blog URL, analytics tool
