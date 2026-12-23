import { getCollection, type CollectionEntry } from "astro:content"

export type Tone = "plain" | "amortiza" | "chess" | "templens" | "lichess" | "color"

const tones: Record<string, Tone> = {
  "amortiza": "amortiza",
  "chess-roadmap": "chess",
  "templens": "templens",
  "lichess4chess": "lichess",
  "guess-the-color": "color",
}

// Order of the projects page, also used by the "next project" link
const order = [
  "amortiza",
  "chess-roadmap",
  "templens",
  "lichess4chess",
  "rinha-de-backend",
  "animal-detection",
  "zepp-ping-pong",
  "http-server-python",
  "formula-1",
  "adocao-caosciente",
  "caaso-eletroniks",
  "guess-the-color",
]

// Pictures that need the whole width of the card on the project's own page
const wideVisuals = ["chess-roadmap", "templens", "animal-detection", "formula-1", "adocao-caosciente", "caaso-eletroniks"]

export const isWideVisual = (slug: string) => wideVisuals.includes(slug)

export const hasVisual = (slug: string) => order.includes(slug)

export function getSlug(entry: CollectionEntry<"projects">) {
  return entry.id.split("/")[0]
}

export function getTone(entry: CollectionEntry<"projects">): Tone {
  return tones[getSlug(entry)] ?? "plain"
}

export async function getProjects(lang: string) {
  return (await getCollection("projects"))
    .filter(({ data }) => !data.draft && data.lang === lang)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}

export async function getNextProject(entry: CollectionEntry<"projects">) {
  const projects = await getProjects(entry.data.lang)
  const next = order[(order.indexOf(getSlug(entry)) + 1) % order.length]
  return projects.find((project) => getSlug(project) === next)
}
