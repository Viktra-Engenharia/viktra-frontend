import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Collections start empty; routes (/blog/, /obras/, /servicos/) are created only once there is real content.

const blog = defineCollection({
  // Files starting with "_" (the post template) are never loaded, not even in dev.
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(), // h1; may be longer and more natural than seoTitle
        seoTitle: z.string().max(60).optional(), // <title> and og:title; falls back to title
        description: z.string().max(160),
        keyword: z.string(), // main search phrase the post targets
        // "Resposta rápida": 2 to 5 one-line answers shown above the text (featured-snippet friendly).
        resumo: z.array(z.string()).max(5).default([]),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        // Stock/free photo provenance (author + photo page with its license); shown under the cover.
        coverCredito: z.object({ autor: z.string(), fonte: z.string(), url: z.string().url() }).optional(),
        tags: z.array(z.string()).default([]),
        autor: z.string().optional(),
        faq: z.array(z.object({ pergunta: z.string(), resposta: z.string() })).default([]),
        // Public sources for every rule, standard or general figure cited in the text.
        fontes: z.array(z.object({ titulo: z.string(), url: z.string().url() })).default([]),
        draft: z.boolean().default(false),
      })
      .refine((post) => !post.cover || Boolean(post.coverAlt), {
        message: 'coverAlt é obrigatório quando há cover.',
        path: ['coverAlt'],
      }),
});

const obras = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/obras' }),
  schema: ({ image }) =>
    // One photo per delivered project. Solar obras publish two figures (kWh and savings); other
    // categories show their local and service instead. No detail page.
    z
      .object({
        foto: image(),
        alt: z.string(),
        local: z.string().optional(), // neighbourhood/condo shown on the tile
        // Same values as `servicos.categoria`; /obras/ groups the tiles by it.
        categoria: z.enum(['solar', 'carregador', 'boiler']).default('solar'),
        geracaoMensalKwh: z.number().positive().optional(), // required when categoria is solar
        economiaAnual: z.number().positive().optional(), // R$; required when categoria is solar
        // Client testimonial. Rendered only when `autorizado` is true (written authorization on file).
        depoimento: z
          .object({
            texto: z.string(),
            nome: z.string(),
            local: z.string().optional(),
            autorizado: z.boolean(),
          })
          .optional(),
        ordem: z.number().int(), // display order, ascending
        // Obra sem autorização de imagem não deve ser publicada (filtrar nas rotas).
        autorizacaoImagem: z.boolean(),
        draft: z.boolean().default(false),
      })
      .refine((obra) => obra.categoria !== 'solar' || obra.geracaoMensalKwh !== undefined, {
        message: 'geracaoMensalKwh é obrigatório em obras de energia solar.',
        path: ['geracaoMensalKwh'],
      })
      .refine((obra) => obra.categoria !== 'solar' || obra.economiaAnual !== undefined, {
        message: 'economiaAnual é obrigatório em obras de energia solar.',
        path: ['economiaAnual'],
      }),
});

const servicos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicos' }),
  // The file id (slug) is the URL segment. The markdown body is the page copy (no H1: the page renders `titulo`).
  // Every service body uses the same H2s, in order: O que você ganha · O que está incluído (list) ·
  // Como funciona (list, bold step names) · Prazo, garantia e segurança (or "Segurança da instalação" when prazo/garantia are not confirmed) · O que define o preço ·
  // Perguntas frequentes (H3 per question) · Peça seu orçamento/proposta (what to send on WhatsApp).
  // `categoria` also selects the calculator kind on the service page (solar | carregador | boiler).
  schema: ({ image }) =>
    z
      .object({
        titulo: z.string(),
        seoTitle: z
          .string()
          .max(60)
          .refine((value) => value.endsWith(' | Viktra'), { message: 'seoTitle deve terminar com " | Viktra".' }),
        descricao: z.string().max(160), // meta description
        resumo: z.string(), // 1-2 sentences for service tiles and the page banner
        ordem: z.number().int(),
        categoria: z.enum(['solar', 'carregador', 'boiler']),
        keyword: z.string(), // target search phrase, e.g. "energia solar em São Carlos"
        // Service photo (tile on the home + page banner). Missing = PhotoPlaceholder until it is sent.
        imagem: image().optional(),
        imagemAlt: z.string().optional(),
        // "Como funciona" section of the service page; empty = the section is not rendered.
        etapas: z.array(z.object({ titulo: z.string(), descricao: z.string() })).default([]),
        // Mini FAQ of the service page (also feeds FAQPage JSON-LD); empty = the section is not rendered.
        faq: z.array(z.object({ pergunta: z.string(), resposta: z.string() })).default([]),
        draft: z.boolean().default(false),
      })
      .refine((servico) => !servico.imagem || Boolean(servico.imagemAlt), {
        message: 'imagemAlt é obrigatório quando há imagem.',
        path: ['imagemAlt'],
      }),
});

export const collections = { blog, obras, servicos };
