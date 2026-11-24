import { ArrowDown, EyeOff, ShieldCheck } from "lucide-react";
import type { AnonymizeResult } from "@/lib/assistant/anonymize";
import { HighlightedOriginal, RedactedText } from "./text";

export function PrivacyCompare({ anon }: { anon: AnonymizeResult }) {
  return (
    <div className="space-y-2 text-sm">
      <div className="rounded-lg border border-border bg-card p-3">
        <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          <EyeOff className="size-3" /> Lo que escribiste (solo lo ves tú)
        </div>
        <p className="leading-6">
          <HighlightedOriginal text={anon.original} values={anon.matches.map((m) => m.value)} />
        </p>
      </div>
      <div className="flex justify-center text-privacy">
        <ArrowDown className="size-4" />
      </div>
      <div className="rounded-lg border border-privacy/30 bg-privacy-soft p-3">
        <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-privacy-foreground">
          <ShieldCheck className="size-3" /> Lo que recibe el modelo de IA
        </div>
        <p className="leading-6 text-foreground">
          <RedactedText text={anon.redacted} />
        </p>
      </div>
      <ul className="flex flex-wrap gap-1.5 pt-1">
        {anon.matches.map((m, i) => (
          <li key={i} className="flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5 text-xs text-muted-foreground">
            <span className="pii-tag">[{m.type}]</span> detectado
          </li>
        ))}
      </ul>
    </div>
  );
}
