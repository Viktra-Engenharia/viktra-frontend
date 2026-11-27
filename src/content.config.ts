import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Collections start empty; routes (/blog/, /obras/, /servicos/) are created only once there is real content.

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string().max(160),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        tags: z.array(z.string()).default([]),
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
    z.object({
      titulo: z.string(),
      cidade: z.string(),
      estado: z.enum(['SP', 'GO']), // TODO(conteudo): confirmar se atendem outros estados.
      segmento: z.enum(['residencial', 'comercial', 'industrial', 'rural', 'especial']),
      potenciaKwp: z.number().positive(),
      paineis: z.number().int().positive().optional(),
      economiaMensal: z.number().positive().optional(), // TODO(conteudo): só com dado real de conta.
      data: z.coerce.date(),
      fotos: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      depoimento: z.object({ nome: z.string(), texto: z.string() }).optional(), // TODO(conteudo): só com autorização.
      // Obra sem autorização de imagem não deve ser publicada (filtrar nas rotas).
      autorizacaoImagem: z.boolean(),
      draft: z.boolean().default(false),
    }),
});

const servicos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicos' }),
  schema: z.object({
    titulo: z.string(),
    descricao: z.string(),
    ordem: z.number().int(),
    categoria: z.enum(['solar', 'bateria', 'eletrica', 'pos-venda']),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, obras, servicos };
