import { AlertTriangle, BookOpen, ExternalLink, Globe, HelpCircle, MessageSquarePlus, PenLine, RotateCw, ShieldCheck, UserRoundCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { anonymize } from "@/lib/assistant/anonymize";
import { REVIEW_LABELS } from "@/lib/assistant/classify";
import { ASSISTANT } from "@/lib/assistant/config";
import { PrivacyCompare } from "./PrivacyCompare";

const FLOW = [
  { icon: MessageSquarePlus, title: "Inicias o retomas un chat", text: "Desde «Nuevo chat» o seleccionando una conversación del historial." },
  { icon: PenLine, title: "Escribes tu pregunta", text: "Aura detecta en vivo si incluiste datos personales." },
  { icon: ShieldCheck, title: "Se ocultan tus datos", text: "Nombre, documento, correo y teléfono se reemplazan por etiquetas antes de enviar." },
  { icon: UserRoundCheck, title: "Se evalúa si requiere una persona", text: "Temas sensibles se derivan a un asesor, sin respuesta definitiva de IA." },
  { icon: Globe, title: "Busca en fuentes oficiales", text: "Consulta el portal de la Sede Medellín, sus dependencias, facultades y documentos enlazados." },
  { icon: BookOpen, title: "Responde solo con lo verificado", text: "Cita cada fuente con enlace directo. Si no hay información suficiente, lo dice." },
  { icon: AlertTriangle, title: "Aviso de confiabilidad", text: "Cada respuesta indica si tiene respaldo y sus límites." },
  { icon: RotateCw, title: "Si algo falla, reintentas", text: "Un mensaje claro y un botón para intentar de nuevo." },
];

const EXAMPLE = anonymize(
  "Hola, me llamo Laura Gómez, mi cédula es 1.023.456.789. Mi correo es laura.gomez@mail.com y mi teléfono 300 123 4567",
);

export function HowItWorks() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="rounded-full">
          <HelpCircle /> <span className="hidden sm:inline">Cómo funciona</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Cómo funciona Aura</SheetTitle>
          <SheetDescription>El recorrido de cada consulta, de principio a fin.</SheetDescription>
        </SheetHeader>
        <div className="space-y-8 px-4 pb-8">
          <ol className="relative space-y-4 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-px before:bg-border">
            {FLOW.map((f, i) => (
              <li key={f.title} className="relative flex gap-3">
                <span className="z-10 flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-card">
                  <f.icon className="size-4 text-muted-foreground" />
                </span>
                <div className="pt-1">
                  <div className="text-sm font-medium">
                    <span className="mr-1.5 font-mono text-xs text-muted-foreground">{i + 1}</span>
                    {f.title}
                  </div>
                  <p className="text-sm text-muted-foreground">{f.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <section className="rounded-xl border border-source/25 bg-source-soft p-4">
            <h3 className="mb-1 text-sm font-semibold text-source-foreground">Fuente principal de información</h3>
            <p className="text-sm leading-6 text-source-foreground/90">
              El portal oficial de la {ASSISTANT.organization} y los sitios de la Universidad enlazados desde él: facultades,
              dependencias, reglamentos, acuerdos, resoluciones e instructivos.
            </p>
            <ul className="mt-2 space-y-1 text-xs leading-5 text-source-foreground/90">
              <li>• Prioriza la normativa oficial vigente y avisa cuando un documento fue modificado o derogado.</li>
              <li>• Separa la información oficial de la que no pudo verificar.</li>
              <li>• No inventa datos: si no encuentra información suficiente, lo indica.</li>
            </ul>
            <a
              href={ASSISTANT.portalUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-source-foreground underline-offset-4 hover:underline"
            >
              medellin.unal.edu.co <ExternalLink className="size-3" />
            </a>
          </section>

          <section>
            <h3 className="mb-3 text-sm font-semibold">Antes y después de la anonimización</h3>
            <PrivacyCompare anon={EXAMPLE} />
          </section>

          <section>
            <h3 className="mb-3 text-sm font-semibold">Temas que siempre revisa una persona</h3>
            <ul className="space-y-2">
              {Object.values(REVIEW_LABELS).map((r) => (
                <li key={r.label} className="rounded-lg border border-review/30 bg-review-soft p-3">
                  <div className="text-sm font-medium text-review-foreground">{r.label}</div>
                  <p className="text-xs text-review-foreground/80">{r.reason}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </SheetContent>
    </Sheet>
  );
}
