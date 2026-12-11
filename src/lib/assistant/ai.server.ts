import { OpenRouter } from "@openrouter/sdk";
import { ConnectionError, RequestTimeoutError } from "@openrouter/sdk/models/errors";
import { pickFreeModels, type AiErrorReason, type CatalogModel, type FreeModel } from "./free-models";

const INSTRUCTIONS = `Eres Aura, asistente académico para estudiantes de la Universidad Nacional de Colombia, Sede Medellín.
Responde en español, claro y breve (máximo 3 párrafos cortos, texto plano sin markdown).
Reglas:
- No tienes acceso a internet ni al portal medellin.unal.edu.co: nunca digas que consultaste fuentes.
- No inventes fechas, tarifas, plazos, normas ni trámites específicos de la UNAL. Si la pregunta los requiere, dilo con honestidad y recomienda consultar el portal oficial o la dependencia correspondiente.
- Para preguntas generales (ciencia, cultura, estudio) da orientación general y precisa.
- El texto puede contener marcadores como [NOMBRE] o [DOCUMENTO]: son datos anonimizados, no intentes deducirlos.`;

let cache: { at: number; models: FreeModel[] } | null = null;

function client() {
  const apiKey = process.env["OPENROUTER_API_KEY"];
  if (!apiKey) throw new Error("missing key");
  return new OpenRouter({ apiKey, timeoutMs: 45000 });
}

function reasonOf(e: unknown): AiErrorReason {
  if (e instanceof ConnectionError || e instanceof RequestTimeoutError) return "connection";
  const status = (e as { statusCode?: number })?.statusCode;
  if (status === 429) return "rate_limit";
  if (status === 402) return "not_free";
  return "unavailable";
}

export async function listFreeModels(): Promise<FreeModel[]> {
  if (cache && Date.now() - cache.at < 10 * 60_000) return cache.models;
  const all: CatalogModel[] = [];
  for await (const page of await client().models.list({})) {
    all.push(...((page as unknown as { result: { data: CatalogModel[] } }).result?.data ?? (page as unknown as { data: CatalogModel[] }).data ?? []));
  }
  const models = pickFreeModels(all);
  cache = { at: Date.now(), models };
  return models;
}

export async function askModel(
  query: string,
  model: string,
): Promise<{ text: string; model: string } | { error: AiErrorReason }> {
  try {
    const free = await listFreeModels();
    if (!free.some((m) => m.id === model)) return { error: "not_free" };
    const r = await client().chat.send({
      chatRequest: {
        model,
        stream: false,
        messages: [
          { role: "system", content: INSTRUCTIONS },
          { role: "user", content: query },
        ],
      },
    });
    const c = r.choices[0]?.message.content;
    const text = (typeof c === "string" ? c : "").trim();
    return text ? { text, model } : { error: "unavailable" };
  } catch (e) {
    const reason = reasonOf(e);
    console.error("OpenRouter error", reason, (e as { statusCode?: number })?.statusCode);
    return { error: reason };
  }
}
