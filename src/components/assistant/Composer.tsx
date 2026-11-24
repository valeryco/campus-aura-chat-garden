import { ArrowUp, Info, ShieldCheck, Zap, X } from "lucide-react";
import { forwardRef, useMemo } from "react";
import { anonymize } from "@/lib/assistant/anonymize";
import { AI_LIMITS_NOTICE } from "@/lib/assistant/config";
import { cn } from "@/lib/utils";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  busy: boolean;
  failNext: boolean;
  onCancelFail: () => void;
}

export const Composer = forwardRef<HTMLTextAreaElement, Props>(function Composer(
  { value, onChange, onSend, busy, failNext, onCancelFail },
  ref,
) {
  const detected = useMemo(() => anonymize(value).matches, [value]);
  const canSend = value.trim().length > 0 && !busy;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-3">
      {(detected.length > 0 || failNext) && (
        <div className="mb-2 flex flex-wrap gap-2">
          {detected.length > 0 && (
            <span className="inline-flex animate-fade-up items-center gap-1.5 rounded-full border border-privacy/30 bg-privacy-soft px-2.5 py-1 text-xs text-privacy-foreground">
              <ShieldCheck className="size-3.5" />
              Se ocultarán {detected.length} {detected.length === 1 ? "dato" : "datos"} antes de enviar:
              {[...new Set(detected.map((d) => d.type))].map((t) => (
                <span key={t} className="pii-tag">[{t}]</span>
              ))}
            </span>
          )}
          {failNext && (
            <span className="inline-flex animate-fade-up items-center gap-1.5 rounded-full border border-destructive/25 bg-destructive-soft px-2.5 py-1 text-xs text-destructive">
              <Zap className="size-3.5" /> Simulación: la próxima consulta fallará
              <button type="button" onClick={onCancelFail} aria-label="Cancelar simulación de error" className="rounded-full p-0.5 hover:bg-card">
                <X className="size-3" />
              </button>
            </span>
          )}
        </div>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (canSend) onSend();
        }}
        className="flex items-end gap-2 rounded-[1.75rem] border border-border bg-card p-2 pl-5 shadow-composer transition-colors focus-within:border-ring/50"
      >
        <label htmlFor="composer" className="sr-only">
          Escribe tu pregunta
        </label>
        <textarea
          id="composer"
          ref={ref}
          rows={1}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (canSend) onSend();
            }
          }}
          placeholder="Pregúntale algo a Aura…"
          className="field-sizing-content max-h-48 min-h-10 flex-1 resize-none bg-transparent py-2 text-[15px] leading-6 outline-none placeholder:text-muted-foreground"
        />
        <button
          type="submit"
          disabled={!canSend}
          aria-label="Enviar mensaje"
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-full transition-all",
            canSend ? "bg-primary text-primary-foreground hover:opacity-85" : "bg-muted text-muted-foreground",
          )}
        >
          <ArrowUp className="size-4.5" />
        </button>
      </form>
      <p className="mx-auto mt-2.5 flex max-w-2xl items-start justify-center gap-1.5 text-center text-[11.5px] leading-4 text-muted-foreground">
        <Info className="mt-px size-3 shrink-0" />
        <span>{AI_LIMITS_NOTICE}</span>
      </p>
    </div>
  );
});
