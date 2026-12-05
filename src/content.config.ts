import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.json' }),
  schema: ({ image }) => z.object({
    order: z.number().int().positive(),
    title: z.string().min(1),
    pageTitle: z.string().min(1),
    cardTitle: z.string().min(1),
    cardDescription: z.string().min(1),
    cardAnchor: z.string().optional(),
    titleLanguage: z.enum(['be', 'en', 'lt', 'ru']).optional(),
    kind: z.string().min(1),
    date: z.string().min(1),
    preview: image(),
    paragraphs: z.array(z.string().min(1)).min(1),
    gallery: z.array(z.object({
      image: image(),
      alt: z.string().min(1),
      wide: z.boolean().default(false),
      column: z.string().min(1).optional(),
    })).min(1),
  }),
});

export const collections = { projects };
