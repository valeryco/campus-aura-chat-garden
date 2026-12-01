import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";

const INSTRUCTIONS = `Eres Aura, asistente académico para estudiantes de la Universidad Nacional de Colombia, Sede Medellín.
Responde en español, claro y breve (máximo 3 párrafos cortos, texto plano sin markdown).
Reglas:
- No tienes acceso a internet ni al portal medellin.unal.edu.co: nunca digas que consultaste fuentes.
- No inventes fechas, tarifas, plazos, normas ni trámites específicos de la UNAL. Si la pregunta los requiere, dilo con honestidad y recomienda consultar el portal oficial o la dependencia correspondiente.
- Para preguntas generales (ciencia, cultura, estudio) da orientación general y precisa.
- El texto puede contener marcadores como [NOMBRE] o [DOCUMENTO]: son datos anonimizados, no intentes deducirlos.`;

export async function askModel(query: string): Promise<{ text: string } | { error: string }> {
  try {
    const stream = await streamResponse({
      model: "openai/gpt-6.1-sol",
      instructions: INSTRUCTIONS,
      input: query,
    });
    let text = "";
    for await (const ev of stream) {
      if (ev.type === "response.output_text.delta") text += ev.delta;
    }
    text = text.trim();
    return text ? { text } : { error: "empty" };
  } catch (e) {
    if (e instanceof GatewayError) console.error("AI gateway error", e.code, e.httpStatus, e.ids);
    else console.error("AI error", e);
    return { error: "unavailable" };
  }
}
