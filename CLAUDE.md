# CLAUDE.md

@AGENTS.md

## Claude Code specifics

- Project rules (goal, stack, design, SEO, content) live in `AGENTS.md` (imported above). **Don't duplicate**
  them here; if something is a project rule, edit `AGENTS.md`.
- Talk to the user in **English**, briefly. Site copy stays in pt-BR.
- Before building a section, read its part of `docs/design/DESIGN.md` and open `docs/design/reference/` in the
  browser. The reference is visual only (placeholder content); the page structure and conversion rules in
  `AGENTS.md` win. After each section: build, check at 390 and 1440px, report deviations and TODOs, wait for OK.
- New tasks: start with a short plan and wait for approval.
- The build plan and step status live in `docs/PLAN.md`; read it at the start of each step and tick it when done.
- Prefer editing existing files; no extra docs or files unless asked.
- Validate with `npm run dev -- --host`; always finish with `npm run build`.
- One section per task; `/clear` between sections to keep context lean.
- Never commit keys, tokens or `.env` files.

## Project memory (update when we decide something new)

- Goal: get visitors to message Viktra on WhatsApp. No lead form for now (reconfirmed 2026-11-30, despite the briefing).
- Visual direction "Obra em campo" approved (docs/design/DESIGN.md); brand orange `#fc6e00` (2026-11-30).
- Footer: DESIGN navy 4-column footer with data from `site.ts`; no blog/social links yet (2026-11-30).
- Every section (hero included) is at least 100svh tall, content centred; all widths (2026-11-30).
- No sticky WhatsApp bar on mobile (removed 2026-11-26); in-page CTAs only.
- Confirmed 2026-11-30: "mais de 150 projetos concluídos", founded in 2021 (`site.foundedYear`), and the founder photos (Andrey, Ricardo) may be published.
- Fio B: engineers say it's low impact today — config parameter only, no copy around it.
- FAQ answers in `faq.ts` confirmed true as written (2026-11-30), incl. the Fio B mention in "A conta de luz vai zerar?", free site visit, credit line, 30–45 day lead time and warranty terms.
- The WhatsApp number is also the voice line (`tel:` ok); "proposta sem compromisso" may be promised (2026-11-30).
- Website v2 (2026-12-09, branch `feat/website-v2`, plan in `docs/PLAN.md`): home becomes generalist ("Engenharia em Energia"),
  service pages get calculator + explanation + mini FAQ, obras grouped by service with optional depoimentos, Maps on `/contato/`.
  Supersedes the 2026-12-01 cuts (values block on `/sobre/`, testimonials). **Never launch/deploy (`websiteLive: true`, merge to
  main) until the user says so explicitly.** Missing photos = solid red `PhotoPlaceholder`.
- Footer phone/e-mail links use 32px tap boxes (exception to the 44px rule, to keep them close together) (2026-11-30).
- Placeholder-only sections (testimonials, unanswered FAQ) render in dev only, never in the production build.
- Baseline (2026-11-26, local preview): Lighthouse mobile 99/100/100/100, LCP ~1.9s, CLS ~0.
- Full landing (2026-11-30, local preview): 99/100/100/69 (SEO only `noindex` while `allowIndexing` is false), LCP 2.0s, CLS 0.012.
- Hosting: Cloudflare Pages (2026-11-30). Domain: www.viktra.com.br.
- Launched 2026-12-02: landing only (`site.websiteLive: false` strips other pages; `/` 302 → landing), indexing on.
  DNS on Cloudflare (nameservers changed in Hostnet's Registro panel; registrar is Hostnet, not editable in registro.br).
  E-mail stays at Hostnet: keep MX/SPF/DKIM/DMARC and mail hosts DNS-only. Apex = proxied `192.0.2.1` + Redirect Rule
  → www (301). Domain expires 2027-01-04: confirm renewal.
- Website approved 2026-11-30: multi-page institutional site at `/`; landing moved to `/energia-solar-sao-carlos/`
  (Instagram bio link must point there). Blog ships with a reusable post template and the first reviewed posts.
- Blog posts are written with the `viktra-blog` skill (`.claude/skills/viktra-blog/`) and always land as
  `draft: true` until a person reviews them, with no TODOs in the text (only confirmed facts); post model has `seoTitle`, `keyword`, `resumo`, `fontes` (2026-12-01).
- Blog URL (separate project): _(TBD)_
- Final Canva fonts: _(confirm Oswald/Montserrat)_
- Analytics: Cloudflare Web Analytics (cookieless, injected by Cloudflare, page views only) kept on (2026-12-07);
  `track()` events still a no-op until a tool with custom events is chosen.
- GTM `GTM-N2KNF99T` + GA4 `G-2QPMRNMPBE` (CEO request, 2026-12-07): GA4 lives inside the GTM container
  (`docs/analytics/gtm-container.json`), never loaded by the site. `track()` pushes to `dataLayer` (no personal data).
  Consent Mode v2 defaults to denied; banner + `/privacidade/`; GTM loads on first interaction or 4s after load, only on
  `site.analytics.hosts`. WhatsApp messages get "(origem: source/medium)" from stored UTMs.
- Cloudflare e-mail obfuscation is off (2026-12-07): its script blocked rendering and hid the e-mail from crawlers.
- v1.0 decisions (2026-12-01): one WhatsApp number; legal name "Viktra"; serves **SP only** (ignore Goiás
  everywhere); no coverage claim ("2 estados + de 20 cidades" removed); hours "Seg. a sex., 7h30 às 17h30";
  no response-time line; address/CNPJ/CREA and WhatsApp messages approved; hero title and supporting text
  approved; landing social proof = authorized obras via `ObraTile` (testimonials concept dropped); the two
  first blog posts reviewed and published. Lead times, offer and service-page TODOs: ignored for v1.0.
- Open content questions: calculator parameters, real team photo for the hero, segments, SVG logo.
