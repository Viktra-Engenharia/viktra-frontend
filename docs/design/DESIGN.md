# Viktra — Design reference: "Obra em campo"

Chosen direction for the **landing page** and the **final website** (blog, services, portfolio).
A working HTML/CSS concept lives in `reference/` (`index.html`, `blog.html`, `style.css`). Open it in a browser
to see the look and motion. Treat it as a **visual reference, not production code**: rebuild it in the project's
stack and follow this document wherever the two disagree.

Precedence when anything conflicts: **the user's instructions → the conversion briefing (content, structure,
legal, performance) → this document (look and feel) → the reference HTML.**

---

## 1. Concept in one paragraph

Strength and trust from people who actually climb onto the roof. The page borrows the **"V" of the logo** as its
main graphic device: sections are cut with a V-shaped diagonal, buttons have a slanted edge, bullets are small
inverted triangles. Typography is **big, condensed, uppercase Oswald**. **Orange is dominant** (full-bleed bands),
**navy** is the structural colour, and **real photos of the team and installations** carry the human side. It is
the closest of the four concepts to the existing Canva mockup.

Five signatures. If all five are present, it reads as "Obra em campo":
1. V-cut section edges (`clip-path`), alternating orange / light / navy bands.
2. Oversized uppercase Oswald 700 headlines with **one highlighted word** (orange on light/navy, navy-on-paper slab on orange).
3. Slanted-edge buttons (`clip-path` with a 14px angled right side).
4. Inverted-triangle bullets and the thin diagonal hatch pattern on orange.
5. Outlined numerals (`-webkit-text-stroke`) for sequences and indexes.

---

## 2. Design tokens

Paste into the global stylesheet (e.g. `src/styles/tokens.css`). **Components never use raw hex values.**

```css
:root{
  /* Brand palette — "Identidade Visual Nova" */
  --c-orange:      #fc6e00;  /* primary brand orange: fills, bands, accents on navy */
  --c-orange-2:    #ff8200;  /* hover / lighter orange */
  --c-orange-ink:  #b84f00;  /* orange TEXT on light backgrounds (4.7:1 on --c-paper) */
  --c-navy:        #0e1e48;  /* structural colour, text on light and on orange */
  --c-navy-2:      #0e2855;  /* raised surfaces on navy (cards) */
  --c-paper:       #f7f7f7;  /* light background */
  --c-white:       #ffffff;  /* cards on paper */
  --c-ink:         #222222;  /* body text on paper */
  --c-gray:        #919191;  /* brand grey: decorative only (rules, disabled), NOT for text on paper */
  --c-muted:       #5b6275;  /* secondary text on paper */
  --c-muted-dark:  #c4cbe0;  /* secondary text on navy */
  --c-line:        #dddddd;  /* hairlines on paper */
  --c-line-dark:   rgba(247,247,247,.15); /* hairlines on navy */

  /* Type */
  --f-display: "Oswald", "Arial Narrow", sans-serif-condensed, sans-serif;
  --f-body:    "Montserrat", system-ui, sans-serif;

  --fs-hero:   clamp(3.2rem, 9.4vw, 9.6rem);  /* hero h1 */
  --fs-h2:     clamp(2.6rem, 7vw, 6.4rem);    /* section titles */
  --fs-h2-sm:  clamp(2.2rem, 5vw, 4.6rem);    /* titles inside split layouts */
  --fs-h3:     clamp(1.6rem, 2.4vw, 2.2rem);  /* card titles */
  --fs-stat:   clamp(2.8rem, 5vw, 4.4rem);
  --fs-body:   1rem;      /* 16px minimum on mobile */
  --fs-lead:   1.1rem;
  --fs-small:  .875rem;
  --fs-eyebrow:.85rem;

  --lh-display: .9;
  --lh-body:    1.6;
  --ls-eyebrow: .2em;     /* uppercase labels */
  --ls-button:  .1em;

  /* Shape */
  --cut: 7vw;             /* depth of the V-cut on section edges */
  --slant: 14px;          /* button slanted edge */
  --radius: 0;            /* this direction uses NO rounded corners */

  /* Spacing & layout */
  --container: min(1240px, 92vw);
  --space-section: clamp(72px, 10vw, 120px);
  --gap-s: 8px; --gap-m: 16px; --gap-l: 32px; --gap-xl: 56px;

  /* Motion */
  --ease-out: cubic-bezier(.2,.8,.2,1);
  --dur-reveal: .9s;
}
```

### Colour note
The new identity PDF uses `#fc6e00`. The older conversion briefing mentions `#fc4f00`. **Use `#fc6e00`** (new
identity) unless the team says otherwise. Keep it in one token so a change is one line.

---

## 3. Colour rules (contrast-checked)

| Foreground | Background | Ratio | Allowed use |
|---|---|---|---|
| navy `#0e1e48` | paper `#f7f7f7` | 15.1 | everything |
| navy | orange `#fc6e00` | 5.7 | everything: **default text colour on orange** |
| orange | navy | 5.7 | everything: headings, numbers, eyebrows on navy |
| orange | navy-2 `#0e2855` | 5.1 | everything |
| muted-dark `#c4cbe0` | navy | 10.0 | body text on navy |
| orange-ink `#b84f00` | paper | 4.7 | orange text of any size on light backgrounds |
| **orange** | **paper** | **2.7** | **NOT for text.** Fills, shapes, underlines and icons next to a text label only |
| **white/paper** | **orange** | **2.7–2.9** | **NOT for text or icons.** Only the logo variant from the brand kit |
| grey `#919191` | paper | 2.9 | not for text; use `--c-muted` |

Consequences for the concept (fix these when rebuilding):
- Hero highlight word ("PRÓPRIA" in white on orange) → **navy text on a paper slab** (a skewed paper block
  behind the word), or simply navy. Same for the final CTA ("PODE TRABALHAR").
- Orange words in headings on paper ("OBRAS **ENTREGUES**") → use `--c-orange-ink`. Brand-orange `#fc6e00` stays for
  headings on navy.
- Small orange eyebrows on paper (`01 / Sobre nós`) → `--c-orange-ink`.
- Photo captions / chips on orange → navy text (already the case).

Band rhythm down the page: **orange → paper → navy → paper → orange → navy footer**. Never two navy or two orange
bands in a row.

---

## 4. Typography

- **Oswald** (400, 500, 600, 700): all headings, buttons, eyebrows, stats, numbers, nav. Always **uppercase**.
  Headlines 700, line-height .85–.95, slight negative tracking only at very large sizes.
- **Montserrat** (400, 500, 600, 700): body, lists, forms, FAQ answers. Sentence case. Body weight 400, emphasis 600.
- Self-host via `@fontsource/oswald` and `@fontsource/montserrat`, latin + latin-ext subsets, `font-display: swap`.
  Preload only the Oswald 700 file used in the hero.
- One `h1` per page. Headline pattern: 2–4 short lines, **one** highlighted word or phrase.
- Outlined text (`color: transparent; -webkit-text-stroke: 2px var(--c-navy)`) only for **decorative or
  duplicated** words (e.g. the middle hero line, giant "BLOG" watermark, service numerals). Never for text that
  must be read on its own; outlined text fails contrast at small sizes.
- Eyebrows: Oswald 500, `--fs-eyebrow`, uppercase, `letter-spacing: var(--ls-eyebrow)`.
- Running text max width ~34em. Left-aligned on mobile (never justified).

---

## 5. Signature shapes (exact recipes)

```css
/* V-cut at the bottom of a band (hero, blog header) */
.cut-bottom{ clip-path: polygon(0 0,100% 0,100% calc(100% - var(--cut)),50% 100%,0 calc(100% - var(--cut))); }
/* V-cut at the top of a band, pointing up (services on navy) */
.cut-top-peak{ clip-path: polygon(0 var(--cut),50% 0,100% var(--cut),100% 100%,0 100%); }
/* V-notch at the top, pointing down (final CTA on orange) */
.cut-top-notch{ clip-path: polygon(0 0,50% var(--cut),100% 0,100% 100%,0 100%); }
/* Add padding equal to --cut on the cut side so content never sits in the clipped area. */

/* Slanted button */
.btn{ clip-path: polygon(0 0,100% 0,calc(100% - var(--slant)) 100%,0 100%); }

/* Inverted-triangle bullet (from the V of the logo) */
li::before{ content:""; width:24px; height:20px; background:var(--c-orange); clip-path:polygon(0 0,100% 0,50% 100%); }

/* Diagonal hatch on orange bands */
.hatch::before{ content:""; position:absolute; inset:0; opacity:.18; mix-blend-mode:multiply; pointer-events:none;
  background:repeating-linear-gradient(-62deg,transparent 0 46px,var(--c-navy) 46px 48px); }

/* Diagonal photo crop */
.photo-slant{ clip-path: polygon(0 0,100% 0,86% 100%,0 100%); }
```

**Focus visibility:** `clip-path` also clips `outline`. Buttons and clipped links must show focus with
`outline-offset: -4px` (inset) or an inset `box-shadow`, never a normal outline. Check with the keyboard.

---

## 6. Layout

- Container `--container`. Mobile-first; breakpoints at **640 / 960 / 1240px**. Must work at 320, 390, 768, 1024, 1440.
- Desktop hero: two columns (1.3fr headline / .7fr photo + text + CTA). Mobile: one column, headline first,
  photo below the CTA or dropped, so the **first CTA is visible without scrolling** at 390×700.
- Section header pattern: eyebrow (index + name) → huge h2 on the left, short paragraph or button on the right,
  aligned to the bottom. Stacks on mobile.
- Grids: services 4 → 2 → 1 columns with a 4px gap (tiles touch, like panels). Portfolio uses an asymmetric
  12-column grid on desktop (one 7-col tall tile + smaller tiles), single column on mobile.
- No rounded corners, no drop shadows. Separation comes from colour bands, hairlines and the 4px tile gap.
- Wide decorative elements (rotated marquee) must not cause horizontal scroll: wrap the page in
  `overflow-x: clip` (not `hidden` on `body`, which breaks `position: sticky`).

---

## 7. Components

| Component | Look | Notes |
|---|---|---|
| **Nav** | Transparent over the orange hero; logo left, Oswald uppercase links, slanted navy button right | On mobile: logo + WhatsApp button only (or a simple menu). Navy logo on orange/paper, white logo on navy |
| **Button (primary)** | Navy fill, paper text, slanted edge, Oswald 600 uppercase, `--ls-button` | On navy bands the primary flips to orange fill + navy text. Hover: darker fill and the button **grows to the right** (extra right padding), no colour flashes. Min height 48px |
| **Button (WhatsApp)** | Same shape, orange fill + navy text, WhatsApp icon left | Always a real `<a href="https://wa.me/...">` |
| **Hero** | Full-bleed orange + hatch, V-cut bottom, 3-line headline (line 2 outlined) | Title states the **benefit** (briefing §6). The slogan "Liberdade é produzir a própria energia" can stay as the eyebrow or the 3-line display, but a benefit line + CTA must be above the fold |
| **Stats bar** | Navy strip overlapping the hero's V-cut, 4 cells, big orange Oswald numbers, uppercase labels | Only real, confirmed numbers |
| **Steps strip** | Rotated (-2deg) navy marquee with orange top/bottom border, steps separated by ▼ | Decorative only (`aria-hidden`). The real "Como funciona" section must also exist as an ordered list with deadlines |
| **Como funciona** | Ordered list, one row per step: outlined numeral, Oswald title, 1 line of text, deadline chip (orange, navy text) | Use the 5 real steps: orçamento, vistoria, projeto e aprovação, instalação, economia (kept 2026-11-30; pós-venda lives in AfterSales) |
| **Service tile** | navy-2 tile, outlined orange numeral, Oswald title, list with hairlines; hover → whole tile turns orange, text navy | On touch, no hover dependency: all content visible by default |
| **Project tile** | Photo with navy gradient at the bottom, orange chip top-right (kWp or "Híbrido"), city/segment eyebrow in orange, title in paper | Real photos only, with authorisation. Include city, kWp and savings when available |
| **Testimonial** | Paper card on white, 6px orange left border, quote in Montserrat 500, name + city in Oswald uppercase | Photo/name only with authorisation |
| **Calculator** (new) | Navy panel on a paper band. Inputs: large Montserrat fields with 2px navy border, no radius; labels as Oswald eyebrows. Result: orange big numbers on navy, shown as **ranges** | Numeric keyboard on mobile, labels on every field, clear errors, "simulação com Fio B incluso" note visible |
| **Lead form** (new) | 2 fields (nome, WhatsApp) + unchecked LGPD consent + primary button | Privacy link next to the button |
| **FAQ** (new) | `<details>` list, Oswald uppercase questions, orange triangle marker that rotates when open, hairline separators | No JS needed |
| **Offer banner** (new) | Thin orange strip above the nav or below the hero: navy text, end date always visible | Content from `src/data/`; disappears after the end date |
| **Sticky mobile CTA** (new) | Fixed bottom bar on mobile: two slanted buttons (Simular / WhatsApp), navy background | Respects `env(safe-area-inset-bottom)`; hidden when the calculator or final CTA is on screen |
| **Blog card** | White card, photo 16:10, orange-ink eyebrow, Oswald title; hover lifts 6px | Blog header: navy band, V-cut, giant outlined "BLOG" watermark |
| **Article** | Sticky photo column on desktop + text column; h3 with orange outlined index ("01 O telhado"); triangle-bullet checklist | Max 70ch line length |
| **Footer** | Navy, white logo, 4 columns (slogan, address, contact, CREA/CNPJ), orange Oswald column titles | Year generated automatically |

---

## 8. Motion

One orchestrated moment, everything else quiet:
- **Hero load:** each headline line slides up from a mask (`translateY(105%) → 0`, `--dur-reveal`, staggered
  .1s / .22s / .34s), then the side text and CTA fade up (.55s / .7s). CSS only.
- **Steps marquee:** 30s linear infinite loop (duplicate the content once, translate -50%).
- **Hovers:** button grows to the right; service tile fills orange; project photo scales 1.05 over .6s;
  blog card lifts 6px.
- No scroll-triggered reveals that start at `opacity: 0` (content must be visible without JS and for crawlers).
- `@media (prefers-reduced-motion: reduce)`: no animation, marquee static, everything visible.
- Animate only `transform` and `opacity`. No animation library.

---

## 9. Imagery

- **Real photos of the team on site and finished roofs.** No stock photos of people. No text inside images.
- Treatment: navy gradient at the bottom of the photo (for legible captions), optional diagonal crop
  (`.photo-slant`). Keep colour natural. Do not tint photos orange.
- The concept's CSS-drawn "photos" (sun + panel grid) are placeholders only. Do not ship them.
- `astro:assets` (AVIF/WebP, width/height set), hero image `loading="eager" fetchpriority="high"`, others lazy.
- Icons: simple SVG strokes (2px), navy or orange, never emoji.
- Logo: use the brand SVG files (navy with orange triangles on light; white with orange triangles on navy;
  white with navy triangles on orange).

---

## 10. Page mapping

**Landing page (conversion, briefing §6):**
Hero (orange, V-cut) → Stats bar → **Calculator** (paper) → Como funciona (paper, with the decorative steps strip
above it) → Prova social: project tiles + testimonials (paper) → Garantia e pós-venda (navy, service-tile style)
→ FAQ (paper) → CTA final + lead form (orange, V-notch) → Footer (navy). Sticky mobile CTA throughout.
"Também fazemos" (baterias, elétrica) as one small row. Blog link only in the footer.

**Final website:**
- Home: the reference `index.html` structure (hero, stats, steps, sobre, serviços, obras, blog teaser, CTA).
- Sobre: split layout (slanted photo + text), founders block, values as triangle list.
- Serviços: one section per line of service using the service tile + detail list; each ends with a CTA.
- Obras (portfolio): asymmetric grid; project page = hero photo, spec chips (cidade, kWp, módulos, economia), gallery, testimonial.
- Blog: reference `blog.html` (navy header with watermark, category filters, featured story, card grid).
- Every page ends with the orange CTA band.

---

## 11. Don'ts

- No rounded corners, pill buttons, card shadows or gradients other than the photo overlay.
- No white or paper text on orange. No brand-orange text on paper.
- No more than one highlighted word per headline.
- No centred body text; only the final CTA band is centred.
- No outlined text for anything a reader must rely on.
- No purple, teal or extra accent colours. Grey `#919191` is not a text colour.
- Do not copy the concept's placeholder numbers, projects or testimonials into production. Mark gaps as
  `TODO(conteudo): ...`.
