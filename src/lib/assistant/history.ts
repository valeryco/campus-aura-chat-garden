import type { Conversation } from "./types";

const DAY = 86_400_000;

/** Agrupa el historial como ChatGPT: Hoy, Ayer, 7 días, 30 días, Anteriores. */
export function groupByDate(list: Conversation[], now = Date.now()) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const today = start.getTime();
  const buckets: { label: string; test: (t: number) => boolean }[] = [
    { label: "Hoy", test: (t) => t >= today },
    { label: "Ayer", test: (t) => t >= today - DAY },
    { label: "Últimos 7 días", test: (t) => t >= today - 7 * DAY },
    { label: "Últimos 30 días", test: (t) => t >= today - 30 * DAY },
    { label: "Anteriores", test: () => true },
  ];
  const sorted = [...list].sort((a, b) => b.updatedAt - a.updatedAt);
  const groups = buckets.map((b) => ({ label: b.label, items: [] as Conversation[] }));
  for (const c of sorted) {
    const i = buckets.findIndex((b) => b.test(c.updatedAt));
    groups[i]?.items.push(c);
  }
  return groups.filter((g) => g.items.length > 0);
}
