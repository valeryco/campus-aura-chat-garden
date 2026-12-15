import type { SourceDoc } from "./knowledge";
import type { Coverage } from "./types";

export function sourcesDisclaimer(sources: Pick<SourceDoc, "file">[], coverage: Coverage = "general"): string {
  if (sources.length > 0) {
    const n = sources.length;
    return `Respuesta generada con IA a partir de ${n} ${n === 1 ? "fuente" : "fuentes"}: ${sources
      .map((s) => s.file)
      .join(", ")}. Verifica los datos importantes.`;
  }
  if (coverage === "reference") {
    return "Respuesta generada con IA con apoyo en la Base de referencia Aura. Verifica los datos importantes.";
  }
  return "Respuesta generada con IA sin fuentes: no la uses para decisiones importantes.";
}
