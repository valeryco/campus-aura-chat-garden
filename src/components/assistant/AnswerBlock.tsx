import {
  AlertTriangle,
  BadgeCheck,
  BookOpen,
  Copy,
  ExternalLink,
  FileText,
  Globe,
  HelpCircle,
  Info,
  Scale,
  SearchX,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { sourcesDisclaimer } from "@/lib/assistant/disclaimers";
import type { SourceDoc } from "@/lib/assistant/knowledge";
import type { AnswerMessage } from "@/lib/assistant/types";
import { cn } from "@/lib/utils";
import { RichParagraph } from "./text";
import { TraceDetails } from "./TraceDetails";

const KIND_ICON = { pagina: Globe, pdf: FileText, normativa: Scale } as const;
const KIND_LABEL = { pagina: "Página web", pdf: "Documento PDF", normativa: "Normativa" } as const;
const STATUS_LABEL = { vigente: "Vigente", modificado: "Modificado", derogado: "Derogado" } as const;

export function AnswerBlock({ msg }: { msg: AnswerMessage }) {
  const [openDoc, setOpenDoc] = useState<SourceDoc | null>(null);
  const hasSources = msg.sources.length > 0;

  return (
    <div className="space-y-4">
      <CoverageBadge coverage={msg.coverage} />

      {msg.paragraphs.length > 0 && (
        <div className="space-y-3 text-[15px]">
          {msg.paragraphs.map((p, i) => (
            <RichParagraph key={i} text={p} onCite={(idx) => setOpenDoc(msg.sources[idx] ?? null)} />
          ))}
        </div>
      )}

      {msg.notices.map((n, i) => (
        <div key={i} className="flex items-start gap-2.5 rounded-xl border border-review/40 bg-review-soft p-3 text-sm text-review-foreground">
          <Scale className="mt-0.5 size-4 shrink-0" />
          <div>
            <div className="font-medium">{n.type === "discrepancia" ? "Documentos con diferencias" : "Normativa modificada"}</div>
            <RichParagraph className="leading-6 text-review-foreground/90" text={n.text} onCite={(idx) => setOpenDoc(msg.sources[idx] ?? null)} />
          </div>
        </div>
      ))}

      {msg.unverified.length > 0 && (
        <div className="rounded-xl border border-dashed border-review/60 p-3.5">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-review-foreground">
            <HelpCircle className="size-3.5" /> No verificado en fuentes oficiales de la Universidad
          </div>
          <div className="space-y-2 text-[15px] text-foreground/90">
            {msg.unverified.map((p, i) => (
              <RichParagraph key={i} text={p} />
            ))}
          </div>
        </div>
      )}

      {hasSources && (
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <BookOpen className="size-3.5" /> Fuentes consultadas
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {msg.sources.map((s, i) => {
              const Icon = KIND_ICON[s.kind];
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setOpenDoc(s)}
                  className="group flex items-start gap-3 rounded-xl border border-border bg-card p-3 text-left transition-all hover:border-source/40 hover:bg-source-soft"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-source-soft text-source-foreground group-hover:bg-card">
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-2 text-sm font-medium leading-5">
                      <span className="mr-1 font-mono text-xs text-source-foreground">[{i + 1}]</span>
                      {s.file}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                      {s.issuer} · {s.updated}
                    </span>
                    <span className="mt-0.5 block truncate font-mono text-[11px] text-source-foreground/80">{hostOf(s.url)}</span>
                  </span>
                  {s.status && s.status !== "vigente" && <StatusPill status={s.status} />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {msg.suggestions.length > 0 && (
        <div>
          <div className="mb-2 text-xs font-medium text-muted-foreground">Dónde consultar directamente</div>
          <div className="flex flex-wrap gap-2">
            {msg.suggestions.map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium transition-colors hover:bg-muted"
              >
                {s.label} <ExternalLink className="size-3" />
              </a>
            ))}
          </div>
        </div>
      )}

      <p
        className={cn(
          "flex items-start gap-2 rounded-lg border px-3 py-2 text-xs leading-5",
          hasSources || msg.coverage === "reference"
            ? "border-source/20 bg-source-soft text-source-foreground"
            : "border-review/40 bg-review-soft text-review-foreground",
        )}
      >
        {hasSources || msg.coverage === "reference" ? <Info className="mt-0.5 size-3.5 shrink-0" /> : <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />}
        {sourcesDisclaimer(msg.sources, msg.coverage)}
      </p>

      <div className="flex flex-wrap items-center gap-1">
        <IconAction
          label="Copiar"
          onClick={() => {
            const text = [...msg.paragraphs, ...msg.unverified].join("\n\n").replace(/\*\*/g, "");
            void navigator.clipboard?.writeText(text);
            toast("Respuesta copiada");
          }}
        >
          <Copy />
        </IconAction>
        <IconAction label="Útil" onClick={() => toast("Gracias por tu opinión")}>
          <ThumbsUp />
        </IconAction>
        <IconAction label="No útil" onClick={() => toast("Gracias, lo tendremos en cuenta")}>
          <ThumbsDown />
        </IconAction>
        <div className="ml-1">
          <TraceDetails trace={msg.trace} coverage={msg.coverage} />
        </div>
      </div>

      <SourceSheet doc={openDoc} index={openDoc ? msg.sources.indexOf(openDoc) : -1} onClose={() => setOpenDoc(null)} />
    </div>
  );
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function CoverageBadge({ coverage }: { coverage: AnswerMessage["coverage"] }) {
  const map = {
    official: { icon: BadgeCheck, text: "Información oficial de la Universidad", cls: "border-source/30 bg-source-soft text-source-foreground" },
    reference: { icon: BookOpen, text: "Base de referencia Aura", cls: "border-source/30 bg-source-soft text-source-foreground" },
    general: { icon: AlertTriangle, text: "Sin documentos de respaldo", cls: "border-review/40 bg-review-soft text-review-foreground" },
    insufficient: { icon: SearchX, text: "Información oficial insuficiente", cls: "border-review/40 bg-review-soft text-review-foreground" },
  } as const;
  const c = map[coverage];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium", c.cls)}>
      <c.icon className="size-3" /> {c.text}
    </span>
  );
}

function StatusPill({ status }: { status: NonNullable<SourceDoc["status"]> }) {
  return (
    <span
      className={cn(
        "shrink-0 rounded-full border px-1.5 py-0.5 text-[10px] font-medium",
        status === "vigente" ? "border-privacy/30 bg-privacy-soft text-privacy-foreground" : "border-review/40 bg-review-soft text-review-foreground",
      )}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}

function IconAction({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground [&_svg]:size-3.5"
    >
      {children}
    </button>
  );
}

function SourceSheet({ doc, index, onClose }: { doc: SourceDoc | null; index: number; onClose: () => void }) {
  const Icon = doc ? KIND_ICON[doc.kind] : FileText;
  return (
    <Sheet open={doc !== null} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="w-full gap-0 overflow-y-auto sm:max-w-md">
        {doc && (
          <>
            <SheetHeader className="border-b border-border pb-4">
              <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-source-soft text-source-foreground">
                <Icon className="size-5" />
              </div>
              <SheetTitle className="text-lg leading-snug">{doc.title}</SheetTitle>
              <SheetDescription>
                Fuente [{index + 1}] · {KIND_LABEL[doc.kind]}
              </SheetDescription>
            </SheetHeader>
            <div className="space-y-5 p-4">
              <dl className="grid grid-cols-2 gap-2 text-xs">
                <Meta k="Publicado por" v={doc.issuer} />
                <Meta k="Fecha o periodo" v={doc.updated} />
                {doc.status && <Meta k="Estado" v={STATUS_LABEL[doc.status]} />}
                <Meta k="Sitio" v={hostOf(doc.url)} />
              </dl>
              <div>
                <div className="mb-2 text-xs font-medium text-muted-foreground">Fragmento usado en la respuesta</div>
                <div className="rounded-xl border border-border bg-card p-4 shadow-composer">
                  <div className="mb-2 text-sm font-semibold">{doc.excerpt.section}</div>
                  <blockquote className="border-l-2 border-source pl-3 text-sm leading-6">
                    <mark className="rounded-sm bg-source-soft px-0.5 text-foreground">{doc.excerpt.text}</mark>
                  </blockquote>
                </div>
              </div>
              <Button asChild className="w-full">
                <a href={doc.url} target="_blank" rel="noreferrer">
                  Abrir fuente original <ExternalLink />
                </a>
              </Button>
              <p className="break-all font-mono text-[11px] leading-4 text-muted-foreground">{doc.url}</p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-lg bg-muted p-2">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="mt-0.5 font-medium">{v}</dd>
    </div>
  );
}
