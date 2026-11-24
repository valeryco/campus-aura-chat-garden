import { ChevronDown, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Pending } from "@/lib/assistant/use-assistant";
import type { Conversation, Message, ReviewMessage, UserMessage } from "@/lib/assistant/types";
import { cn } from "@/lib/utils";
import { AnswerBlock } from "./AnswerBlock";
import { AuraMark } from "./AuraMark";
import { ErrorCard } from "./ErrorCard";
import { PrivacyCompare } from "./PrivacyCompare";
import { ProcessingIndicator } from "./ProcessingIndicator";
import { ReviewCard } from "./ReviewCard";

export function MessageList({
  conversation,
  pending,
  busy,
  onRetry,
  onTicket,
}: {
  conversation: Conversation;
  pending: Pending | null;
  busy: boolean;
  onRetry: (id: string) => void;
  onTicket: (id: string, t: NonNullable<ReviewMessage["ticket"]>) => void;
}) {
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [conversation.messages.length, pending?.step]);

  const byId = new Map<string, Message>(conversation.messages.map((m) => [m.id, m]));

  return (
    <div className="mx-auto w-full max-w-3xl space-y-8 px-4 pb-8 pt-6">
      {conversation.messages.map((m) =>
        m.role === "user" ? (
          <UserBubble key={m.id} msg={m} />
        ) : (
          <div key={m.id} className="flex animate-fade-up gap-3">
            <AuraMark />
            <div className="min-w-0 flex-1 pt-0.5">
              {m.kind === "answer" && <AnswerBlock msg={m} />}
              {m.kind === "review" && (
                <ReviewCard
                  msg={m}
                  query={(byId.get(m.replyTo) as UserMessage | undefined)?.anon.redacted ?? ""}
                  onTicket={(t) => onTicket(m.id, t)}
                />
              )}
              {m.kind === "error" && <ErrorCard msg={m} onRetry={() => onRetry(m.id)} disabled={busy} />}
            </div>
          </div>
        ),
      )}
      {pending && <ProcessingIndicator step={pending.step} />}
      <div ref={end} />
    </div>
  );
}

function UserBubble({ msg }: { msg: UserMessage }) {
  const [open, setOpen] = useState(false);
  const count = msg.anon.matches.length;
  return (
    <div className="flex animate-fade-up flex-col items-end gap-1.5">
      <div className="max-w-[85%] whitespace-pre-wrap rounded-3xl bg-bubble px-4 py-2.5 text-[15px] leading-7">{msg.text}</div>
      {count > 0 && (
        <div className="flex w-full max-w-[85%] flex-col items-end">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="inline-flex items-center gap-1.5 rounded-full border border-privacy/30 bg-privacy-soft px-2.5 py-1 text-xs font-medium text-privacy-foreground transition-colors hover:border-privacy/60"
          >
            <ShieldCheck className="size-3.5" />
            {count} {count === 1 ? "dato personal oculto" : "datos personales ocultos"} antes de enviar
            <ChevronDown className={cn("size-3 transition-transform", open && "rotate-180")} />
          </button>
          {open && (
            <div className="mt-2 w-full animate-fade-up">
              <PrivacyCompare anon={msg.anon} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
