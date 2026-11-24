import { makeUserMessage, respond } from "./engine";
import type { Conversation, ReviewMessage } from "./types";

const DAY = 86_400_000;

function convo(id: string, title: string, at: number, prompts: string[]): Conversation {
  const messages: Conversation["messages"] = [];
  prompts.forEach((p, i) => {
    const t = at + i * 60_000;
    const u = makeUserMessage(p, t);
    messages.push(u, respond(u, {}, t + 4_000));
  });
  return { id, title, createdAt: at, updatedAt: at + prompts.length * 60_000, messages };
}

/** Conversaciones de ejemplo para mostrar cómo se organiza el historial. */
export function seedConversations(now = Date.now()): Conversation[] {
  const nota = convo("seed-nota", "Revisión de nota de Cálculo", now - DAY - 3_600_000, [
    "Quiero que revisen mi calificación del parcial de Cálculo, creo que está mal sumada",
  ]);
  const last = nota.messages[1] as ReviewMessage;
  last.ticket = { id: "HR-2417", channel: "Chat con un asesor" };

  return [
    convo("seed-inscripciones", "Inicio de clases 2027-1", now - 2 * 3_600_000, [
      "¿Hasta cuándo puedo inscribir asignaturas para 2027-1?",
    ]),
    nota,
    convo("seed-estudio", "Consejos para estudiar en parciales", now - 4 * DAY, [
      "Dame consejos para estudiar mejor en época de parciales",
    ]),
    convo("seed-certificado", "Certificado de estudios", now - 12 * DAY, [
      "Soy Andrés Pérez, mi correo es andres.perez@gmail.com. ¿Cómo solicito un certificado de estudios?",
    ]),
    convo("seed-calendario-2026-1", "Calendario 2026-1S modificado", now - 25 * DAY, [
      "¿Qué acuerdo rige el calendario de pregrado 2026-1S?",
    ]),
    convo("seed-biblioteca", "Horario de la biblioteca", now - 40 * DAY, [
      "¿Hasta qué hora abre la biblioteca Efe Gómez los sábados?",
    ]),
  ];
}
