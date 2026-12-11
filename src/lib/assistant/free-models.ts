/** Reglas de modelos gratuitos de OpenRouter (puras, también validadas en el servidor). */
export const DEFAULT_MODEL = "google/gemma-4-31b-it:free";

export interface FreeModel {
  id: string;
  name: string;
}

export interface CatalogModel {
  id: string;
  name: string;
  pricing: { prompt: string; completion: string };
  architecture: { inputModalities: string[]; outputModalities: string[] };
}

export function isFreeTextModel(m: CatalogModel): boolean {
  return (
    m.id.endsWith(":free") &&
    Number(m.pricing.prompt) === 0 &&
    Number(m.pricing.completion) === 0 &&
    m.architecture.inputModalities.includes("text") &&
    m.architecture.outputModalities.includes("text")
  );
}

export function pickFreeModels(catalog: CatalogModel[]): FreeModel[] {
  return catalog
    .filter(isFreeTextModel)
    .map((m) => ({ id: m.id, name: m.name.replace(/\s*\(free\)\s*$/i, "") }))
    .sort((a, b) => (a.id === DEFAULT_MODEL ? -1 : b.id === DEFAULT_MODEL ? 1 : a.name.localeCompare(b.name)));
}

export type AiErrorReason = "unavailable" | "rate_limit" | "connection" | "not_free";
