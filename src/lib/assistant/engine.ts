import { anonymize } from "./anonymize";
import { classifyReview } from "./classify";
import { findGeneral, findKnowledge } from "./knowledge";
import type { AssistantMessage, UserMessage } from "./types";

export const uid = () => Math.random().toString(36).slice(2, 10);

export function makeUserMessage(text: string, now = Date.now()): UserMessage {
  return { id: uid(), role: "user", text, anon: anonymize(text), createdAt: now };
}

/**
 * Recorrido simulado de una consulta: anonimiza → evalúa revisión humana →
 * busca fuentes → responde. El modelo solo "ve" el texto anonimizado.
 */
export function respond(
  user: UserMessage,
  opts: { forceError?: boolean } = {},
  now = Date.now(),
): AssistantMessage {
  const query = user.anon.redacted;
  const base = { id: uid(), role: "assistant" as const, replyTo: user.id, createdAt: now };
  const piiCount = user.anon.matches.length;

  const review = classifyReview(query);
  if (review) {
    return { ...base, kind: "review", category: review, trace: { piiCount, review, sourcesCount: 0 } };
  }
  if (opts.forceError) {
    return { ...base, kind: "error", trace: { piiCount, review: null, sourcesCount: 0 } };
  }
  const kb = findKnowledge(query);
  if (kb) {
    return {
      ...base,
      kind: "answer",
      paragraphs: kb.answer,
      sources: kb.sources,
      trace: { piiCount, review: null, sourcesCount: kb.sources.length },
    };
  }
  return {
    ...base,
    kind: "answer",
    paragraphs: findGeneral(query),
    sources: [],
    trace: { piiCount, review: null, sourcesCount: 0 },
  };
}

export function titleFrom(text: string): string {
  const redacted = anonymize(text).redacted.replace(/\s+/g, " ").trim();
  return redacted.length > 42 ? `${redacted.slice(0, 40).trimEnd()}…` : redacted || "Nuevo chat";
}
