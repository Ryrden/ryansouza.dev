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
    links: z.array(z.object({ text: z.string(), href: z.string() })).default([]),
    // Text of the project's card on the projects page. The body of the file is the story.
    card: z.object({
      label: z.string(),
      headline: z.string(),
      body: z.string(),
      facts: z.array(z.string()),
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
