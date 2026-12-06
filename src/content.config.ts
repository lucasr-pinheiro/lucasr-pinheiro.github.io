import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = ({ image }: SchemaContext) =>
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
  });

// Português (padrão) e inglês: o mesmo id liga as duas versões de um projeto.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema,
});

const projectsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects-en' }),
  schema,
});

export const collections = { projects, projectsEn };
