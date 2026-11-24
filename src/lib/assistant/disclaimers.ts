import type { SourceDoc } from "./knowledge";

export function sourcesDisclaimer(sources: Pick<SourceDoc, "file">[]): string {
  if (sources.length === 0) {
    return "Respuesta generada con IA sin fuentes: no la uses para decisiones importantes.";
  }
  const n = sources.length;
  return `Respuesta generada con IA a partir de ${n} ${n === 1 ? "fuente" : "fuentes"}: ${sources
    .map((s) => s.file)
    .join(", ")}. Verifica los datos importantes.`;
}
