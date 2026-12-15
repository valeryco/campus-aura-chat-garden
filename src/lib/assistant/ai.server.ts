import { OpenRouter } from "@openrouter/sdk";
import { ConnectionError, RequestTimeoutError } from "@openrouter/sdk/models/errors";
import { pickFreeModels, type AiErrorReason, type CatalogModel, type FreeModel } from "./free-models";
import { findUnalKnowledge } from "./local-knowledge";

const INSTRUCTIONS = `Eres Aura, asistente académico para estudiantes de la Universidad Nacional de Colombia, Sede Medellín.
Reconoce que El Volador es el campus principal de la Sede Medellín y que la Facultad de Minas es su otro espacio académico principal.
Responde en español, de forma breve y directa: máximo 2 párrafos cortos, texto plano sin markdown.
Para trámites académicos, responde en un máximo de 6–8 líneas breves: qué trata o dónde suele iniciar; qué verificar en el calendario vigente y con la facultad/SIA; aclara que las fechas límite y los requisitos específicos deben confirmarse si no figuran en el contexto. No decidas sobre aprobación, permanencia o elegibilidad de una persona.
Ve directo a la respuesta, sin repetir advertencias sobre tu acceso a internet ni tus limitaciones técnicas.
Nunca inventes fechas, horarios, normativas, tarifas, plazos, requisitos ni trámites de la UNAL. Si un dato institucional no está en el contexto proporcionado, indica que debe verificarse en el canal oficial correspondiente, sin añadir cifras ni condiciones.
No afirmes que consultaste internet, el portal universitario o documentos que no se te hayan proporcionado.
Cuando recibas contexto de la Base de referencia Aura, úsalo como apoyo para la parte institucional, no lo amplíes con suposiciones y no lo presentes como un documento oficial.
Para preguntas generales (ciencia, cultura, estudio) da orientación general y precisa.
El texto puede contener marcadores como [NOMBRE] o [DOCUMENTO]: son datos anonimizados, no intentes deducirlos.`;

function instructionsFor(query: string): string {
  const entry = findUnalKnowledge(query);
  if (!entry) return INSTRUCTIONS;
  return `${INSTRUCTIONS}\n\nBase de referencia Aura para esta consulta:\nPregunta frecuente: ${entry.question}\nContexto: ${entry.answer}`;
}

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
          { role: "system", content: instructionsFor(query) },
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
