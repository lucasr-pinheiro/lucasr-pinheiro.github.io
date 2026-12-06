import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.string(),
      summary: z.string(),
      order: z.number(),
      tags: z.array(z.string()),
      cover: image(),
      coverAlt: z.string(),
      coverNote: z.string().optional(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
      legacy: z.string().optional(),
    }),
});

export const collections = { projects };
