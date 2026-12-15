import { ChevronDown, FileText, ShieldCheck, UserRound } from "lucide-react";
import { useState } from "react";
import { REVIEW_LABELS } from "@/lib/assistant/classify";
import type { Coverage, Trace } from "@/lib/assistant/types";
import { cn } from "@/lib/utils";

export function TraceDetails({ trace, failed, coverage }: { trace: Trace; failed?: boolean; coverage?: Coverage }) {
  const [open, setOpen] = useState(false);
  const rows = [
    {
      icon: ShieldCheck,
      label: "Datos personales",
      value: trace.piiCount === 0 ? "No se detectaron" : `${trace.piiCount} ocultos antes de enviar`,
    },
    {
      icon: UserRound,
      label: "Revisión humana",
      value: trace.review ? `Requerida · ${REVIEW_LABELS[trace.review].label}` : "No requerida",
    },
    {
      icon: FileText,
      label: "Fuentes",
      value: failed
        ? "No se completó la búsqueda"
          : trace.review
            ? "No aplica"
            : coverage === "reference"
              ? "Base de referencia Aura"
              : trace.sourcesCount === 0
                ? "Sin documentos de respaldo"
                : `${trace.sourcesCount} documento${trace.sourcesCount > 1 ? "s" : ""}`,
    },
  ];
  return (
    <div className="text-xs">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        aria-expanded={open}
      >
        Cómo se procesó
        <ChevronDown className={cn("size-3 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <dl className="mt-1.5 grid animate-fade-up gap-1.5 rounded-lg border border-border bg-muted/50 p-3 sm:grid-cols-3">
          {rows.map((r) => (
            <div key={r.label} className="flex items-start gap-2">
              <r.icon className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
              <div>
                <dt className="text-muted-foreground">{r.label}</dt>
                <dd className="font-medium text-foreground">{r.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
