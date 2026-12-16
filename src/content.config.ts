import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog posts live in `src/content/blog/` as Markdown files named
 * `YYYY-MM-DD-Some-Title.md`. The file name (minus the date) becomes the URL
 * slug, so a post ends up at `/blog/YYYY/MM/DD/Some-Title/`.
 *
 * Tip: `npm run new-post "My shiny new post"` scaffolds a file for you.
 */
const blog = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/blog',
    // Keep the original (case-sensitive) file name as id so old URLs keep working.
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
