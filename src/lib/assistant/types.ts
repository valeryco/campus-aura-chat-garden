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

export interface AnswerMessage extends AssistantBase {
  kind: "answer";
  paragraphs: string[];
  sources: SourceDoc[];
}

export interface ReviewMessage extends AssistantBase {
  kind: "review";
  category: ReviewCategory;
  ticket?: { id: string; channel: string };
}

export interface ErrorMessage extends AssistantBase {
  kind: "error";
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
