---
name: viktra-blog
description: Write SEO blog posts in pt-BR for the Viktra website (src/content/blog/) about solar energy, hybrid systems and batteries, EV chargers, residential boilers and electrical safety, researched, fact-checked and readable by anyone. Use for any request to write, suggest, plan or update a blog post, article or "post para o blog" for Viktra, even if the word "SEO" is not said.
---

# Viktra blog posts

Viktra is an electrical engineering company in São Carlos, SP (serves SP and GO): solar PV, batteries and
hybrid systems, EV chargers, boilers and electrical work. Engineers are USP graduates registered with CREA-SP.
Each post must **rank for one real search**, **answer it better than the pages already ranking**, be
understood by **any reader** (from someone who has never seen a solar panel to an engineer), and lead
naturally to a WhatsApp conversation.

Output: one file `src/content/blog/<slug>.md`, built from `src/content/blog/_modelo-de-post.md` (the `_` keeps it off the site), with
`draft: true`. A human reviews it and switches `draft` off. Never publish it yourself.

## Ground rules (non-negotiable)

- **pt-BR**, correct accents, Brazilian terms ("conta de luz", "placa solar", "disjuntor", "chuveiro").
- **Never invent anything about Viktra**: prices, deadlines, savings, number of installations, clients,
  brands, services, warranties or certifications. Use only what is in `src/data/site.ts`, `src/data/faq.ts`,
  `src/content/servicos/*.md`, `CLAUDE.md` and `AGENTS.md`.
- **No `TODO`s or placeholders in a post, ever.** Write only what you can confirm (from the files above or
  a public source). If a Viktra fact is not confirmed, leave it out and phrase the text so it reads complete
  without it; list the missing fact in the report as a question for the team instead.
- **Every rule, standard, law, tariff or general figure needs a public source**, checked online now, and
  listed in `fontes`. Prefer primary sources: gov.br/aneel, planalto.gov.br (laws), INMETRO, ABNT (cite
  the standard number, e.g. NBR 5410), CRESESB/CEPEL (solar irradiation), EPE, CPFL/Enel/Equatorial
  pages, ABSOLAR/ABVE for market data. If you can't verify a number, give a range with its source or
  leave it out.
- No fear marketing, no fake urgency, no "instale antes que a regra mude". **Fio B / Lei 14.300**: mention
  only neutrally and only when the topic requires it; never build the post around it.
- Prices only as public market ranges with a source and date ("em 2026, segundo ..."), never as a Viktra quote.
- Safety: never write step-by-step DIY electrical work. Explain *why* it needs a qualified professional
  (NBR 5410, ART, risk), and stop there.

## Workflow

### 1. Topic and keyword

If the user gave a topic, use it. If not, pick one from `references/topics.md` that has no post yet
(`ls src/content/blog`) and suggest 3 options with their keyword in one short message.

Then research the search (WebSearch, pt-BR results):
- The main keyword: what people actually type, ideally a question or "como / quanto / vale a pena / qual".
  Add the city ("em São Carlos") only when the intent is local (hiring, price, installation); keep
  informational topics national.
- 4–8 related questions people ask (People Also Ask, related searches, forums, Reclame Aqui).
- Read the top 3–5 ranking pages: note what they cover, what they get wrong or leave out, and how long
  they are. The post must cover everything they cover and add something they don't (a clearer
  explanation, a worked example, a checklist, a comparison table, local context for São Carlos/SP).
- Check existing posts and service pages so the new post doesn't compete with them for the same keyword.

### 2. Outline (show it before writing when the user is present)

```
Keyword: ...
Search intent: learn | compare | decide | hire
Title (h1): ...
seoTitle (≤60): ...
Sections (## as questions): ...
What we add that competitors don't: ...
Internal links: ...
Viktra facts not confirmed (left out of the text, asked in the report): ...
```

If the user is actively in the conversation, post the outline and wait for an OK. If they asked for the
full post in one go, continue.

### 3. Write for every reader (layered depth)

Structure, in this order:

1. **First sentence answers the question** and contains the keyword. 2–3 lines total; whoever stops here
   already has the answer.
2. `resumo` (frontmatter, shown as "Resposta rápida"): 2–5 one-line takeaways.
3. **4–7 `##` sections written as the questions readers ask** ("Energia solar funciona em dia nublado?").
   The page builds the table of contents from them. `###` only inside a `##`, never skip levels.
   No `#` in the body (the h1 comes from `title`).
4. **Basics first, depth later**: start each section in plain words, then add the detail. Put the
   genuinely technical part (formulas, standards, sizing math) in one section near the end titled like
   "Para quem quer os detalhes técnicos" so beginners can skip it and experts still find it.
5. **Explain every technical term the first time** in the same sentence, in parentheses or with a comparison:
   "inversor (o aparelho que transforma a energia das placas na energia usada pela casa)",
   "kWh, a unidade que aparece na sua conta de luz".
6. **At least one concrete example** with simple math the reader can repeat with their own bill
   (clearly marked as an example, with assumptions stated and sourced).
7. A list or a table where items are comparable (pros/cons, on-grid vs. híbrido vs. off-grid, chargers by
   power level). Tables: 3–4 columns max so they work on a phone.
8. **Closing section** that summarizes and invites the reader to send their questions or ask for a
   no-obligation proposal on WhatsApp ("proposta sem compromisso" is allowed). The WhatsApp button
   appears automatically under the article: don't paste wa.me links.

Readability (most readers are on a phone, coming from Instagram):
- Paragraphs of 2–4 lines, one idea each. Sentences ideally under 25 words.
- Talk to the reader as "você". Active voice. No filler ("Neste artigo vamos falar sobre...", "É importante
  ressaltar que..."), no clichés ("energia do futuro"), no exaggeration.
- Bold only the key phrase of a paragraph, at most once per paragraph.
- Body length 900–1,600 words (more only if the competitors need it and every paragraph earns its place).

### 4. On-page SEO checklist

- `title`: natural question/statement, keyword near the start.
- `seoTitle`: ≤60 chars (the build rejects more), keyword first, ends with " | Viktra" when it fits.
- `description`: ≤160 chars (the build rejects more), keyword + the answer + reason to click.
- `keyword` set; keyword appears in title, description, first sentence and at least one `##`;
  variations and synonyms spread naturally (never stuff).
- Slug (file name): short, lowercase, no accents, hyphens, keyword-based, no dates or stop words
  (`energia-solar-dia-nublado.md`).
- `tags`: 1–2 from the fixed list in `references/topics.md`, spelled exactly the same.
- **Internal links (2–4)** with descriptive anchor text, never "clique aqui":
  - matching service: `/servicos/energia-solar/`, `/servicos/carregador-carro-eletrico/`, `/servicos/boiler/`
    (hybrid systems and batteries link to `/servicos/energia-solar/` until they have their own page);
  - other posts in `src/content/blog/` when relevant (only `draft: false` ones, or ones created together);
  - `/obras/` when talking about real installations; `/energia-solar-sao-carlos/` for the savings calculator.
- External links only to the sources, in `fontes` (not inline).
- `faq`: 3–5 questions taken from the research (People Also Ask), **not already answered by a `##`
  heading**, each answer 1–3 sentences and self-contained. They become FAQPage JSON-LD.
- `pubDate`: today. `autor`: leave commented unless the user names who signs.
- Inline images: optional; same rules as the cover below, each with a descriptive `alt`.

### 5. Cover image (every post has one)

Prefer a real, authorized Viktra photo when the user provides one. Otherwise use a free stock photo:

1. **Sources, in order:** Pexels (pexels.com) or Unsplash (unsplash.com, but **not "Unsplash+"** images,
   which are paid). Both licenses allow free commercial use without permission. Never use Google Images,
   other sites, or AI-generated images, and never anything marked editorial-only.
   Pexels is easiest to search from the browser: collect `a[href*="/photo/"]` links + `img.alt` from the
   search page, then preview candidates at
   `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&w=700`.
2. **Choose a photo that:**
   - shows the post's subject literally (cloudy sky + panels; an open breaker panel; an EV plugged in);
   - is landscape (it's cropped to 16:10 on the page);
   - has **no text, no prominent brand logos and no recognizable faces**;
   - doesn't contradict Brazil (no foreign plugs/sockets, no right-hand-drive cars in close-up, no snow
     on a post about São Carlos) and doesn't show unsafe practice (bare hands on live parts, no PPE);
   - isn't presented as Viktra's work: it illustrates the topic, nothing more.
3. **Confirm the license on the photo page** (Pexels shows "Free to use"; Unsplash shows "Free to use under
   the Unsplash License") and note the photographer's name and the photo page URL.
4. **Download** at ~1600px wide into `src/assets/blog/<slug>.jpg`:
   - Pexels: `curl -sSfL -o src/assets/blog/<slug>.jpg "https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=1600"`
   - Unsplash: the photo's `images.unsplash.com/photo-...` URL with `?w=1600&q=80&fm=jpg`.
   Check it is a real JPEG of the expected size (`file src/assets/blog/<slug>.jpg`). Astro converts it
   to AVIF/WebP at build time; don't commit anything above ~600 KB.
5. **Frontmatter:**
   ```yaml
   cover: ../../assets/blog/<slug>.jpg
   coverAlt: "objective pt-BR description of what is in the photo"
   coverCredito:
     autor: "Photographer name"
     fonte: "Pexels"   # or "Unsplash"
     url: "https://www.pexels.com/photo/..."
   ```
   The credit is shown under the cover ("Foto: autor / fonte").

### 6. Save and verify

1. Copy the template frontmatter structure; fill every field; delete the template's guidance comments
   and every `TODO(conteudo)` (`grep TODO` on the file must return nothing).
2. Keep `draft: true`.
3. Run `npm run build` and fix any schema errors (title/description length, URL format).
4. Optionally open `/blog/<slug>/` in the dev server (`npm run dev -- --host`) at 390px to check headings,
   "Resposta rápida", table of contents and FAQ.

### 7. Report to the user (in English, short)

- File path and URL, keyword, seoTitle, description, word count.
- Viktra facts left out because they aren't confirmed, as questions for the team (they could strengthen
  the post once answered).
- Sources used (one line each).
- Cover photo used (photographer, source, license) and, if useful, a suggestion for a real Viktra photo
  that could replace it later.
- Claims an engineer should double-check before publishing.

## Updating an existing post

Re-check every number and source, refresh competitor research, add what's missing, set `updatedDate`
to today. Keep the slug (changing it breaks links and rankings).
