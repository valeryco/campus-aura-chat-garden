import { Fragment, type ReactNode } from "react";

/** Muestra etiquetas [NOMBRE], [CORREO]… como fichas visibles. */
export function RedactedText({ text }: { text: string }) {
  const parts = text.split(/(\[(?:NOMBRE|DOCUMENTO|CORREO|TELÉFONO)\])/g);
  return (
    <>
      {parts.map((p, i) =>
        /^\[(NOMBRE|DOCUMENTO|CORREO|TELÉFONO)\]$/.test(p) ? (
          <span key={i} className="pii-tag">
            {p}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

/** Resalta en el texto original los valores que se van a ocultar. */
export function HighlightedOriginal({ text, values }: { text: string; values: string[] }) {
  if (values.length === 0) return <>{text}</>;
  const esc = values.map((v) => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${esc.join("|")})`, "g");
  return (
    <>
      {text.split(re).map((p, i) =>
        values.includes(p) ? (
          <span key={i} className="pii-strike">
            {p}
          </span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

/** Párrafo con **negritas**, saltos de línea y citas [1]. */
export function RichParagraph({
  text,
  onCite,
  className,
}: {
  text: string;
  onCite?: (index: number) => void;
  className?: string;
}) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\[\d+\]|\n)/g);
  const out: ReactNode[] = tokens.map((t, i) => {
    if (t === "\n") return <br key={i} />;
    if (t.startsWith("**") && t.endsWith("**")) return <strong key={i} className="font-semibold">{t.slice(2, -2)}</strong>;
    const cite = /^\[(\d+)\]$/.exec(t);
    if (cite) {
      const n = Number(cite[1]);
      return (
        <button
          key={i}
          type="button"
          onClick={() => onCite?.(n - 1)}
          className="mx-0.5 inline-flex h-4.5 min-w-4.5 -translate-y-0.5 items-center justify-center rounded-full bg-source-soft px-1 align-middle font-mono text-[10px] font-medium text-source-foreground transition-colors hover:bg-source hover:text-primary-foreground"
          aria-label={`Ver fuente ${n}`}
        >
          {n}
        </button>
      );
    }
    return <Fragment key={i}>{t}</Fragment>;
  });
  return <p className={className ?? "leading-7"}>{out}</p>;
}
