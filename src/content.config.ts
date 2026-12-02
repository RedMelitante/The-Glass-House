import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    pubDate: z.coerce.date(),
    author: z.string().default('Orny Beltrame'),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    heroImage: z.string().optional(),
    originalUrl: z.string().optional(),
    slug: z.string(),
    readingTime: z.number().optional(),
    /** Call-to-action box shown in the post (design/Blog.dc.html): heading, text and the matching service page. */
    cta: z
      .object({
        service: z.string(),
        url: z.string(),
        title: z.string(),
        text: z.string(),
      })
      .optional(),
  }),
});

export const collections = { blog };
