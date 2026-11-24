import { RotateCw, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ErrorMessage } from "@/lib/assistant/types";
import { TraceDetails } from "./TraceDetails";

export function ErrorCard({ msg, onRetry, disabled }: { msg: ErrorMessage; onRetry: () => void; disabled: boolean }) {
  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-destructive/25 bg-destructive-soft p-4">
        <div className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-card text-destructive">
            <WifiOff className="size-4.5" />
          </span>
          <div className="space-y-1">
            <h3 className="font-semibold">No pudimos procesar tu consulta</h3>
            <p className="text-sm leading-6 text-muted-foreground">
              El servicio tardó demasiado en responder. Tu mensaje no se perdió y tus datos siguen protegidos.
            </p>
            <div className="pt-2">
              <Button variant="retry" size="sm" onClick={onRetry} disabled={disabled}>
                <RotateCw /> Intentar nuevamente
              </Button>
            </div>
          </div>
        </div>
      </div>
      <TraceDetails trace={msg.trace} failed />
    </div>
  );
}
