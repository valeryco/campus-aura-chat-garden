import type { AnonymizeResult } from "./anonymize";
import type { ReviewCategory } from "./classify";
import type { SourceDoc } from "./knowledge";

export interface UserMessage {
  id: string;
  role: "user";
  text: string;
  anon: AnonymizeResult;
  createdAt: number;
}

export interface Trace {
  piiCount: number;
  review: ReviewCategory | null;
  sourcesCount: number;
}

interface AssistantBase {
  id: string;
  role: "assistant";
  replyTo: string;
  createdAt: number;
  trace: Trace;
}

/**
 * official: respaldada por fuentes institucionales.
 * reference: apoyada en la base local de referencia Aura.
 * general: orientación general sin fuentes (no verificada).
 * insufficient: no hay información oficial suficiente; no se inventa respuesta.
 */
export type Coverage = "official" | "reference" | "general" | "insufficient";

export interface Notice {
  type: "discrepancia" | "vigencia";
  text: string;
}

export interface AnswerMessage extends AssistantBase {
  kind: "answer";
  coverage: Coverage;
  paragraphs: string[];
  sources: SourceDoc[];
  /** Avisos de normas modificadas, derogadas o contradictorias. */
  notices: Notice[];
  /** Partes de la respuesta que no pudieron verificarse en fuentes oficiales. */
  unverified: string[];
  /** Dónde consultar directamente cuando falta información. */
  suggestions: { label: string; url: string }[];
}

export interface ReviewMessage extends AssistantBase {
  kind: "review";
  category: ReviewCategory;
  ticket?: { id: string; channel: string };
}

export interface ErrorMessage extends AssistantBase {
  kind: "error";
  reason?: "unavailable" | "rate_limit" | "connection" | "not_free";
}

export type AssistantMessage = AnswerMessage | ReviewMessage | ErrorMessage;
export type Message = UserMessage | AssistantMessage;

export interface Conversation {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  messages: Message[];
}

/** Etapas visibles del procesamiento, en orden. */
export const PIPELINE_STEPS = [
  "Protegiendo tus datos personales",
  "Evaluando si requiere revisión humana",
  "Buscando en documentos oficiales",
  "Redactando la respuesta",
] as const;
