import { UNAL_KNOWLEDGE, type UnalKnowledgeEntry } from "@/data/unalKnowledge";

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** Devuelve la entrada local más específica relacionada con la consulta. */
export function findUnalKnowledge(text: string): UnalKnowledgeEntry | null {
  const query = normalize(text);
  let best: { entry: UnalKnowledgeEntry; score: number } | null = null;

  for (const entry of UNAL_KNOWLEDGE) {
    const score = entry.keywords
      .filter((keyword) => (` ${query.replace(/[^a-z0-9 ]/g, " ")} `).includes(` ${normalize(keyword)} `))
      .reduce((total, keyword) => total + normalize(keyword).length, 0);
    const priority = entry.academic && entry.id !== "tramites" ? 1000 : 0;
    if (score > 0 && (best === null || score + priority > best.score)) {
      best = { entry, score: score + priority };
    }
  }

  return best?.entry ?? null;
}
