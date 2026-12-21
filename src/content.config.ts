import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    pinned: z.boolean().default(false),
    draft: z.boolean().default(false),
    toc: z.boolean().default(true),
    ogImage: z.string().optional(),
    // If set, the Notes index links straight here (new tab) instead of to the post page.
    externalUrl: z.url().optional(),
  }),
});

export const collections = { blog };
