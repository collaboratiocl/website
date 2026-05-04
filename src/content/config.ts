import { defineCollection, z } from 'astro:content';

const chaptersCollection = defineCollection({
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    pubDate: z.coerce.date(),
    draft: z.boolean().optional().default(false),
  })
});

export const collections = {
  'chapters': chaptersCollection,
};