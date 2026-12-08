import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog posts (“Insights”). One Markdown file per post in src/content/blog/.
 * `permalink` keeps each post on the same URL it had on the old WordPress
 * site (/YYYY/MM/DD/slug/), so existing links and search rankings survive.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    permalink: z.string().regex(/^\/\d{4}\/\d{2}\/\d{2}\/[^/]+\/$/),
    // Pages CMS keeps uploaded file names as-is, so encode spaces once here.
    image: z.string().optional().transform((v) => v?.trim().replace(/ /g, '%20')),
    categories: z.array(z.string()).default([]),
    source: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
