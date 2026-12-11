import { useCallback, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { askAura, getFreeModels } from "./ai.functions";
import { DEFAULT_MODEL, type FreeModel } from "./free-models";
import { makeUserMessage, respond, titleFrom, uid, withModelText } from "./engine";
import { seedConversations } from "./seed";
import { PIPELINE_STEPS, type Conversation, type ReviewMessage, type UserMessage } from "./types";

const KEY = "aura-prototype-v2-unal";
const STEP_MS = 700;

export interface Pending {
  conversationId: string;
  step: number;
}

export function useAssistant() {
  const [conversations, setConversations] = useState<Conversation[] | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pending, setPending] = useState<Pending | null>(null);
  const [failNext, setFailNext] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const ask = useServerFn(askAura);
  const loadModels = useServerFn(getFreeModels);
  const [models, setModels] = useState<FreeModel[] | null>(null);
  const [model, setModelState] = useState(DEFAULT_MODEL);
  const modelRef = useRef(DEFAULT_MODEL);
  const setModel = useCallback((id: string) => {
    modelRef.current = id;
    setModelState(id);
    localStorage.setItem(KEY + "-model", id);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem(KEY + "-model");
    loadModels()
      .then((r) => {
        setModels(r.models);
        const ids = r.models.map((m) => m.id);
        const pick = saved && ids.includes(saved) ? saved : ids.includes(DEFAULT_MODEL) ? DEFAULT_MODEL : ids[0];
        if (pick) { modelRef.current = pick; setModelState(pick); }
      })
      .catch(() => setModels([]));
  }, [loadModels]);

  useEffect(() => {
    let data: Conversation[] | null = null;
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) data = JSON.parse(raw) as Conversation[];
    } catch {
      data = null;
    }
    setConversations(data ?? seedConversations());
    return () => timers.current.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (conversations) localStorage.setItem(KEY, JSON.stringify(conversations));
  }, [conversations]);

  const update = useCallback((id: string, fn: (c: Conversation) => Conversation) => {
    setConversations((cs) => cs?.map((c) => (c.id === id ? fn(c) : c)) ?? cs);
  }, []);

  const run = useCallback(
    (conversationId: string, user: UserMessage, forceError: boolean) => {
      setPending({ conversationId, step: 0 });
      PIPELINE_STEPS.forEach((_, i) => {
        if (i === 0) return;
        timers.current.push(setTimeout(() => setPending({ conversationId, step: i }), STEP_MS * i));
      });
      timers.current.push(
        setTimeout(async () => {
          let reply = respond(user, { forceError });
          if (reply.kind === "answer" && reply.coverage !== "official") {
            try {
              const r = await ask({ data: { query: user.anon.redacted, model: modelRef.current } });
              reply =
                "text" in r
                  ? withModelText(reply, r.text)
                  : { id: reply.id, role: "assistant", replyTo: reply.replyTo, createdAt: reply.createdAt, kind: "error", reason: r.error, trace: reply.trace };
            } catch {
              reply = { id: reply.id, role: "assistant", replyTo: reply.replyTo, createdAt: reply.createdAt, kind: "error", reason: "connection", trace: reply.trace };
            }
          }
          update(conversationId, (c) => ({
            ...c,
            updatedAt: Date.now(),
            messages: [...c.messages, reply],
          }));
          setPending(null);
        }, STEP_MS * PIPELINE_STEPS.length),
      );
    },
    [ask, update],
  );

  const send = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || pending) return;
      const user = makeUserMessage(trimmed);
      const forceError = failNext;
      setFailNext(false);
      let id = activeId;
      if (!id) {
        id = uid();
        const c: Conversation = {
          id,
          title: titleFrom(trimmed),
          createdAt: Date.now(),
          updatedAt: Date.now(),
          messages: [user],
        };
        setConversations((cs) => [c, ...(cs ?? [])]);
        setActiveId(id);
      } else {
        update(id, (c) => ({ ...c, updatedAt: Date.now(), messages: [...c.messages, user] }));
      }
      run(id, user, forceError);
    },
    [activeId, failNext, pending, run, update],
  );

  const retry = useCallback(
    (errorId: string) => {
      if (!activeId || pending) return;
      const c = conversations?.find((x) => x.id === activeId);
      const err = c?.messages.find((m) => m.id === errorId);
      if (!c || !err || err.role !== "assistant") return;
      const user = c.messages.find((m) => m.id === err.replyTo);
      if (!user || user.role !== "user") return;
      update(activeId, (cc) => ({ ...cc, messages: cc.messages.filter((m) => m.id !== errorId) }));
      run(activeId, user, false);
    },
    [activeId, conversations, pending, run, update],
  );

  const setTicket = useCallback(
    (messageId: string, ticket: NonNullable<ReviewMessage["ticket"]>) => {
      if (!activeId) return;
      update(activeId, (c) => ({
        ...c,
        messages: c.messages.map((m) =>
          m.id === messageId && m.role === "assistant" && m.kind === "review" ? { ...m, ticket } : m,
        ),
      }));
    },
    [activeId, update],
  );

  const remove = useCallback(
    (id: string) => {
      const removed = conversations?.find((c) => c.id === id);
      setConversations((cs) => cs?.filter((c) => c.id !== id) ?? cs);
      if (activeId === id) setActiveId(null);
      return removed;
    },
    [activeId, conversations],
  );

  const restore = useCallback((c: Conversation) => {
    setConversations((cs) => [...(cs ?? []), c].sort((a, b) => b.updatedAt - a.updatedAt));
  }, []);

  const reset = useCallback(() => {
    timers.current.forEach(clearTimeout);
    setPending(null);
    setActiveId(null);
    setFailNext(false);
    setConversations(seedConversations());
  }, []);

  const active = conversations?.find((c) => c.id === activeId) ?? null;

  return {
    conversations,
    active,
    activeId,
    setActiveId,
    newChat: () => setActiveId(null),
    pending: pending && pending.conversationId === activeId ? pending : null,
    busy: pending !== null,
    send,
    retry,
    setTicket,
    remove,
    restore,
    reset,
    failNext,
    setFailNext,
    models,
    model,
    setModel,
  };
}

export type AssistantApi = ReturnType<typeof useAssistant>;
