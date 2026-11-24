import { Check, Loader2 } from "lucide-react";
import { PIPELINE_STEPS } from "@/lib/assistant/types";
import { cn } from "@/lib/utils";
import { AuraMark } from "./AuraMark";

export function ProcessingIndicator({ step }: { step: number }) {
  return (
    <div className="flex animate-fade-up gap-3" role="status" aria-live="polite">
      <AuraMark spinning />
      <div className="flex-1 pt-0.5">
        <div className="mb-2 flex items-center gap-1.5 text-sm font-medium">
          Procesando tu consulta
          <span className="flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-1 animate-pulse-dot rounded-full bg-aura" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </span>
        </div>
        <ol className="space-y-1.5">
          {PIPELINE_STEPS.map((label, i) => (
            <li
              key={label}
              className={cn(
                "flex items-center gap-2 text-sm transition-colors",
                i < step && "text-muted-foreground",
                i === step && "text-foreground",
                i > step && "text-muted-foreground/50",
              )}
            >
              <span className="flex size-4 items-center justify-center">
                {i < step ? (
                  <Check className="size-3.5 text-privacy" />
                ) : i === step ? (
                  <Loader2 className="size-3.5 animate-spin text-aura" />
                ) : (
                  <span className="size-1.5 rounded-full bg-border" />
                )}
              </span>
              {label}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
