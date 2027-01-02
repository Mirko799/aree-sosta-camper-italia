import { z } from "astro/zod";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
export const collections = {
  guide: defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/guide" }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      dateModified: z.iso.date().optional(),
      image: z.string().optional(),
      imageAlt: z.string().optional(),
      newsletter: z.boolean().default(false),
      featured: z.boolean().default(false),
    }),
  }),
};
