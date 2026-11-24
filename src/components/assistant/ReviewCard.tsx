import { CalendarClock, CheckCircle2, ExternalLink, Mail, MessageCircle, Scale, UserRoundCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { REVIEW_LABELS, type ReviewCategory } from "@/lib/assistant/classify";
import { DOCS, PORTALS } from "@/lib/assistant/knowledge";
import type { ReviewMessage } from "@/lib/assistant/types";
import { cn } from "@/lib/utils";
import { RedactedText } from "./text";
import { TraceDetails } from "./TraceDetails";

/** Referencia oficial para que la persona consulte por su cuenta (no es una respuesta). */
const RELATED: Record<ReviewCategory, { label: string; url: string }> = {
  calificaciones: { label: DOCS.estatuto.file, url: DOCS.estatuto.url },
  permanencia: { label: DOCS.estatuto.file, url: DOCS.estatuto.url },
  decision_persona: { label: DOCS.estatuto.file, url: DOCS.estatuto.url },
  financiero: PORTALS.contacto,
  salud: PORTALS.contacto,
};

const CHANNELS = [
  { id: "chat", label: "Chat con un asesor", detail: "Respuesta en menos de 2 h hábiles", icon: MessageCircle },
  { id: "mail", label: "Correo electrónico", detail: "Respuesta en menos de 24 h hábiles", icon: Mail },
  { id: "call", label: "Agendar una llamada", detail: "Elige un horario disponible", icon: CalendarClock },
] as const;

export function ReviewCard({
  msg,
  query,
  onTicket,
}: {
  msg: ReviewMessage;
  query: string;
  onTicket: (t: NonNullable<ReviewMessage["ticket"]>) => void;
}) {
  const [open, setOpen] = useState(false);
  const [channel, setChannel] = useState<(typeof CHANNELS)[number]["id"]>("chat");
  const info = REVIEW_LABELS[msg.category];

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-2xl border border-review/40 bg-review-soft">
        <div className="flex items-start gap-3 p-4">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-review text-primary">
            <UserRoundCheck className="size-4.5" />
          </span>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-review-foreground">Esta consulta necesita revisión humana</h3>
              <span className="rounded-full border border-review/50 bg-card px-2 py-0.5 text-[11px] font-medium text-review-foreground">
                {info.label}
              </span>
            </div>
            <p className="text-sm leading-6 text-review-foreground/90">
              {info.reason} Por eso Aura no genera una respuesta definitiva y te conecta con una persona de la Sede Medellín.
            </p>
            <a
              href={RELATED[msg.category].url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-review-foreground underline-offset-4 hover:underline"
            >
              <Scale className="size-3.5" /> Consulta oficial relacionada: {RELATED[msg.category].label}
              <ExternalLink className="size-3" />
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 border-t border-review/30 bg-card/60 px-4 py-3">
          {msg.ticket ? (
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="size-4 text-privacy" />
              <span>
                Solicitud enviada · <span className="font-mono font-medium">{msg.ticket.id}</span> · {msg.ticket.channel}
              </span>
            </div>
          ) : (
            <>
              <Button variant="review" size="sm" onClick={() => setOpen(true)}>
                <UserRoundCheck /> Contactar a una persona
              </Button>
              <span className="text-xs text-muted-foreground">Un asesor revisará tu caso.</span>
            </>
          )}
        </div>
      </div>
      <TraceDetails trace={msg.trace} />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Contactar a una persona</DialogTitle>
            <DialogDescription>Elige cómo quieres que te atiendan. Compartiremos tu consulta sin datos personales.</DialogDescription>
          </DialogHeader>
          <div className="space-y-2" role="radiogroup" aria-label="Canal de contacto">
            {CHANNELS.map((c) => (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={channel === c.id}
                onClick={() => setChannel(c.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors",
                  channel === c.id ? "border-foreground bg-muted" : "border-border hover:bg-muted/60",
                )}
              >
                <c.icon className="size-4 text-muted-foreground" />
                <span className="flex-1">
                  <span className="block text-sm font-medium">{c.label}</span>
                  <span className="block text-xs text-muted-foreground">{c.detail}</span>
                </span>
                <span className={cn("size-4 rounded-full border-2", channel === c.id ? "border-[5px] border-foreground" : "border-input")} />
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-privacy/30 bg-privacy-soft p-3 text-sm">
            <div className="mb-1 text-[11px] font-medium uppercase tracking-wide text-privacy-foreground">Se compartirá con el asesor</div>
            <p className="leading-6">
              <RedactedText text={query} />
            </p>
            <p className="mt-1 text-xs text-muted-foreground">Categoría: {info.label}</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button
              onClick={() => {
                const label = CHANNELS.find((c) => c.id === channel)?.label ?? "";
                onTicket({ id: `HR-${Math.floor(2000 + Math.random() * 7000)}`, channel: label });
                setOpen(false);
              }}
            >
              Enviar solicitud
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
