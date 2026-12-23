import { defineCollection, z } from "astro:content"

const work = defineCollection({
  type: "content",
  schema: z.object({
    company: z.string(),
    role: z.string(),
    dateStart: z.coerce.date(),
    dateEnd: z.union([z.coerce.date(), z.string()]),
    lang: z.string(),
  }),
})

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()),
    draft: z.boolean().optional(),
    id: z.number().optional(),
    lang: z.string(),
  }),
})

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()),
    draft: z.boolean().optional(),
    lang: z.string(),
    // Opening paragraph of the project's own page. Without it, the page opens with the summary.
    lead: z.string().optional(),
    // Text of the project's card on the projects page.
    // The story in the body of the file is the project's own page.
    card: z.object({
      label: z.string(),
      headline: z.string(),
      body: z.array(z.string()),
      facts: z.array(z.string()),
      links: z.array(z.object({ text: z.string(), href: z.string() })).default([]),
      caption: z.string().optional(),
    }),
  }),
})

const legal = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    lang: z.string(),
  }),
})

export const collections = { work, blog, projects, legal }
