import { SCENARIOS, type Scenario } from "@/lib/assistant/scenarios";
import { ASSISTANT } from "@/lib/assistant/config";
import { AuraMark } from "./AuraMark";

export function EmptyState({ onPick }: { onPick: (s: Scenario) => void }) {
  const suggestions = SCENARIOS.filter((s) => !s.newChatOnly);
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-10">
      <AuraMark className="mb-5 size-12" />
      <h1 className="text-center text-2xl font-semibold tracking-tight sm:text-3xl">¿En qué puedo ayudarte hoy?</h1>
      <p className="mt-2 text-center text-sm text-muted-foreground">{ASSISTANT.tagline}</p>
      <div className="mt-8 grid w-full gap-2 sm:grid-cols-2">
        {suggestions.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onPick(s)}
            className="group rounded-2xl border border-border bg-card p-3.5 text-left transition-all hover:-translate-y-0.5 hover:bg-muted/60 hover:shadow-composer"
          >
            <span className="mb-1 flex items-center gap-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              <span className="flex size-4 items-center justify-center rounded-full bg-muted font-mono text-[10px] group-hover:bg-card">{s.n}</span>
              {s.title}
            </span>
            <span className="line-clamp-2 text-sm">{s.prompt}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
