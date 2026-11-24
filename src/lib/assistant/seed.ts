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
    convo("seed-inscripciones", "Fechas de inscripción 2027-1", now - 2 * 3_600_000, [
      "¿Cuándo abren las inscripciones del semestre 2027-1?",
    ]),
    nota,
    convo("seed-estudio", "Consejos para estudiar en parciales", now - 4 * DAY, [
      "Dame consejos para estudiar mejor en época de parciales",
    ]),
    convo("seed-datos", "Actualizar datos de contacto", now - 12 * DAY, [
      "Soy Andrés Pérez, mi correo es andres.perez@mail.com. ¿Cómo actualizo mi teléfono 312 456 7890 en el portal?",
    ]),
    convo("seed-biblioteca", "Horario de la biblioteca", now - 40 * DAY, [
      "¿Hasta qué hora abre la biblioteca los sábados?",
    ]),
  ];
}
