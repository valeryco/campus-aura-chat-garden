import { AlertTriangle, BookOpen, Copy, FileText, Info, ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { sourcesDisclaimer } from "@/lib/assistant/disclaimers";
import type { SourceDoc } from "@/lib/assistant/knowledge";
import type { AnswerMessage } from "@/lib/assistant/types";
import { cn } from "@/lib/utils";
import { RichParagraph } from "./text";
import { TraceDetails } from "./TraceDetails";

export function AnswerBlock({ msg }: { msg: AnswerMessage }) {
  const [openDoc, setOpenDoc] = useState<SourceDoc | null>(null);
  const hasSources = msg.sources.length > 0;

  return (
    <div className="space-y-4">
      {!hasSources && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-review/40 bg-review-soft px-2.5 py-0.5 text-xs font-medium text-review-foreground">
          <AlertTriangle className="size-3" /> Sin documentos de respaldo
        </span>
      )}

      <div className="space-y-3 text-[15px]">
        {msg.paragraphs.map((p, i) => (
          <RichParagraph key={i} text={p} onCite={(idx) => setOpenDoc(msg.sources[idx] ?? null)} />
        ))}
      </div>

      {hasSources && (
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <BookOpen className="size-3.5" /> Fuentes consultadas
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {msg.sources.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setOpenDoc(s)}
                className="group flex items-start gap-3 rounded-xl border border-border bg-card p-3 text-left transition-all hover:border-source/40 hover:bg-source-soft"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-source-soft text-source-foreground group-hover:bg-card">
                  <FileText className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">
                    <span className="mr-1 font-mono text-xs text-source-foreground">[{i + 1}]</span>
                    {s.file}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {s.issuer} · pág. {s.excerpt.page}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <p
        className={cn(
          "flex items-start gap-2 rounded-lg border px-3 py-2 text-xs leading-5",
          hasSources
            ? "border-source/20 bg-source-soft text-source-foreground"
            : "border-review/40 bg-review-soft text-review-foreground",
        )}
      >
        {hasSources ? <Info className="mt-0.5 size-3.5 shrink-0" /> : <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />}
        {sourcesDisclaimer(msg.sources)}
      </p>

      <div className="flex flex-wrap items-center gap-1">
        <IconAction
          label="Copiar"
          onClick={() => {
            void navigator.clipboard?.writeText(msg.paragraphs.join("\n\n").replace(/\*\*/g, ""));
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
          <TraceDetails trace={msg.trace} />
        </div>
      </div>

      <SourceSheet doc={openDoc} index={openDoc ? msg.sources.indexOf(openDoc) : -1} onClose={() => setOpenDoc(null)} />
    </div>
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
  return (
    <Sheet open={doc !== null} onOpenChange={(o) => !o && onClose()}>
      <SheetContent className="w-full gap-0 overflow-y-auto sm:max-w-md">
        {doc && (
          <>
            <SheetHeader className="border-b border-border pb-4">
              <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-source-soft text-source-foreground">
                <FileText className="size-5" />
              </div>
              <SheetTitle className="text-lg">{doc.title}</SheetTitle>
              <SheetDescription>
                Fuente [{index + 1}] · {doc.file}
              </SheetDescription>
            </SheetHeader>
            <div className="space-y-5 py-5">
              <dl className="grid grid-cols-3 gap-3 text-xs">
                <Meta k="Emitido por" v={doc.issuer} />
                <Meta k="Actualizado" v={doc.updated} />
                <Meta k="Páginas" v={String(doc.pages)} />
              </dl>
              <div>
                <div className="mb-2 text-xs font-medium text-muted-foreground">
                  Fragmento usado · página {doc.excerpt.page}
                </div>
                <div className="rounded-xl border border-border bg-card p-4 shadow-composer">
                  <div className="mb-2 text-sm font-semibold">{doc.excerpt.section}</div>
                  <p className="border-l-2 border-source pl-3 text-sm leading-6">
                    <mark className="rounded-sm bg-source-soft px-0.5 text-foreground">{doc.excerpt.text}</mark>
                  </p>
                  <div className="mt-4 space-y-1.5" aria-hidden>
                    <div className="h-2 w-full rounded bg-muted" />
                    <div className="h-2 w-11/12 rounded bg-muted" />
                    <div className="h-2 w-4/5 rounded bg-muted" />
                  </div>
                </div>
              </div>
              <p className="text-xs leading-5 text-muted-foreground">
                Esta es una vista previa simulada del documento. En la versión final se abriría el PDF original en la página citada.
              </p>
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
