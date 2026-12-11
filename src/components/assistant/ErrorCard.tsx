import { RotateCw, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ErrorMessage } from "@/lib/assistant/types";
import { TraceDetails } from "./TraceDetails";

const COPY = {
  timeout: ["No pudimos procesar tu consulta", "El servicio tardó demasiado en responder. Tu mensaje no se perdió y tus datos siguen protegidos."],
  unavailable: ["El modelo no está disponible", "El modelo gratuito elegido no respondió en este momento. Prueba de nuevo o elige otro modelo gratuito arriba."],
  rate_limit: ["Se alcanzó el límite de uso", "El modelo gratuito recibió demasiadas consultas. Espera un minuto e inténtalo otra vez, o elige otro modelo."],
  connection: ["Falló la conexión", "No pudimos comunicarnos con el servicio de IA. Revisa tu conexión e inténtalo nuevamente."],
  not_free: ["Modelo no gratuito", "Ese modelo ya no figura como gratuito, así que no lo usamos para evitar cobros. Elige otro modelo gratuito."],
} as const;

export function ErrorCard({ msg, onRetry, disabled }: { msg: ErrorMessage; onRetry: () => void; disabled: boolean }) {
  const [title, body] = COPY[msg.reason ?? "timeout"];
  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-destructive/25 bg-destructive-soft p-4">
        <div className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-card text-destructive">
            <WifiOff className="size-4.5" />
          </span>
          <div className="space-y-1">
            <h3 className="font-semibold">{title}</h3>
            <p className="text-sm leading-6 text-muted-foreground">{body}</p>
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
