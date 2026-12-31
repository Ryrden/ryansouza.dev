import { getCollection, type CollectionEntry } from "astro:content"

// Projects with colors of their own. The others use the colors of the site.
const tones: Record<string, string> = {
  "amortiza": "amortiza",
  "chess-roadmap": "chess",
  "templens": "templens",
  "nibble": "nibble",
  "lichess4chess": "lichess",
  "guess-the-color": "color",
}

// The apps on the home page, in order. The first one gets the wide card.
export const apps = ["amortiza", "chess-roadmap", "templens", "nibble", "lichess4chess"]

export function getSlug(entry: CollectionEntry<"projects">) {
  return entry.id.split("/")[0]
}

export function getTone(entry: CollectionEntry<"projects">) {
  return tones[getSlug(entry)] ?? "plain"
}

export async function getProjects(lang: string) {
  return (await getCollection("projects"))
    .filter(({ data }) => !data.draft && data.lang === lang)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
}
