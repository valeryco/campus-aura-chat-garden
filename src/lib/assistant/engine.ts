import { anonymize } from "./anonymize";
import { classifyReview } from "./classify";
import { findGeneral, findKnowledge, INSUFFICIENT, PORTALS } from "./knowledge";
import { findUnalKnowledge } from "./local-knowledge";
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
  const trace = (n: number) => ({ piiCount, review: null, sourcesCount: n });
  const local = findUnalKnowledge(query);
  if (local?.academic) {
    return {
      ...base,
      kind: "answer",
      coverage: "reference",
      paragraphs: [local.academic.start, local.academic.verify, local.academic.caution],
      sources: [],
      notices: [],
      unverified: [],
      suggestions: [PORTALS.sede, PORTALS.contacto, PORTALS.sia],
      trace: trace(0),
    };
  }
  const kb = findKnowledge(query);
  if (kb) {
    return {
      ...base,
      kind: "answer",
      coverage: "official",
      paragraphs: kb.answer,
      sources: kb.sources,
      notices: kb.notices ?? [],
      unverified: kb.unverified ?? [],
      suggestions: [],
      trace: trace(kb.sources.length),
    };
  }
  if (local) {
    return {
      ...base,
      kind: "answer",
      coverage: "reference",
      paragraphs: [],
      sources: [],
      notices: [],
      unverified: [],
      suggestions: [],
      trace: trace(0),
    };
  }
  const general = findGeneral(query);
  if (general) {
    return {
      ...base,
      kind: "answer",
      coverage: "general",
      paragraphs: [],
      sources: [],
      notices: [],
      unverified: general.answer,
      suggestions: general.suggestions ?? [],
      trace: trace(0),
    };
  }
  return {
    ...base,
    kind: "answer",
    coverage: "insufficient",
    paragraphs: INSUFFICIENT.answer,
    sources: [],
    notices: [],
    unverified: [],
    suggestions: INSUFFICIENT.suggestions,
    trace: trace(0),
  };
}

/** Respuesta del modelo de IA: orientación general, siempre marcada como no verificada. */
export function withModelText(reply: AssistantMessage, text: string): AssistantMessage {
  if (reply.kind !== "answer" || reply.coverage === "official") return reply;
  if (reply.coverage === "reference" && reply.paragraphs.length > 0) return reply;
  const paragraphs = text.split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean);
  if (reply.coverage === "reference") {
    return { ...reply, paragraphs, unverified: [] };
  }
  return {
    ...reply,
    coverage: "general",
    paragraphs: [],
    unverified: paragraphs,
    suggestions: reply.suggestions.length ? reply.suggestions : INSUFFICIENT.suggestions,
  };
}

/** Complete local reference answers do not need a model call. */
export function needsModel(reply: AssistantMessage): boolean {
  return reply.kind === "answer" && reply.coverage !== "official" &&
    !(reply.coverage === "reference" && reply.paragraphs.length > 0);
}

export function titleFrom(text: string): string {
  const redacted = anonymize(text).redacted.replace(/\s+/g, " ").trim();
  return redacted.length > 42 ? `${redacted.slice(0, 40).trimEnd()}…` : redacted || "Nuevo chat";
}
