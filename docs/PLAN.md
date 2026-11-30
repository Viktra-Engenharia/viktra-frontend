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

Dropped from DESIGN §10 by decision: sticky mobile CTA, lead form, "Fio B incluso" note.

## Website (after the landing is approved)

| # | Step | Notes |
|---|---|---|
| 11 | `SiteLayout` + nav from `navegacao.ts`; merge landing SEO into `Seo.astro` (prove with a `dist/` diff) | |
| 12 | Sobre: slanted photo + text, founders, values triangle list | Needs real photos/text |
| 13 | Serviços: one section per service, service tiles, CTA each | |
| 14 | Obras: asymmetric grid + project page (spec chips, gallery) | Only items with `autorizacaoImagem: true` |
| 15 | Blog: navy header + watermark, filters, featured story, card grid, article page | Only with real posts |
| 16 | City landings (`/energia-solar-sao-carlos/`) + `/lp/` campaign variants (noindex, canonical) | |
| 17 | 301 redirects from the old site | |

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
