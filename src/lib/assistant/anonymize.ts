export type PiiType = "NOMBRE" | "DOCUMENTO" | "CORREO" | "TELÉFONO";

export interface PiiMatch {
  type: PiiType;
  value: string;
}

export interface AnonymizeResult {
  original: string;
  redacted: string;
  matches: PiiMatch[];
}

const NAME_WORD = "[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+";
const NAME_SEQ = `${NAME_WORD}(?:\\s+(?:de\\s+(?:la\\s+)?|del\\s+)?${NAME_WORD}){0,3}`;

/**
 * Reglas aplicadas en orden. Cada regla reemplaza solo el grupo "pii" y deja
 * intacto el contexto (p. ej. "me llamo", "cédula").
 */
const RULES: { type: PiiType; re: RegExp }[] = [
  { type: "CORREO", re: /(?<pii>[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g },
  {
    type: "DOCUMENTO",
    re: /(?<ctx>\b(?:c[ée]dula(?:\s+de\s+ciudadan[ií]a)?|c\.?\s?c\.?|documento(?:\s+de\s+identidad)?|identificaci[óo]n|dni|pasaporte|tarjeta\s+de\s+identidad|t\.?\s?i\.?)(?:\s+(?:es|n[úu]mero|no\.?|n[°º]))*[\s:#]*)(?<pii>[A-Z]{0,2}\d[\d.\s-]{4,14}\d)/gi,
  },
  { type: "DOCUMENTO", re: /(?<pii>\b\d{1,3}(?:\.\d{3}){2,3}\b)/g },
  {
    type: "TELÉFONO",
    re: /(?<pii>(?:\+\d{1,3}[\s-]?)?(?:\(\d{1,3}\)[\s-]?)?\d{3}[\s-]?\d{3}[\s-]?\d{2,4}\b)/g,
  },
  {
    type: "NOMBRE",
    re: new RegExp(
      `(?<ctx>\\b(?:me\\s+llamo|mi\\s+nombre\\s+es|soy|nombre:)\\s+)(?<pii>${NAME_SEQ})`,
      "gi",
    ),
  },
];

/** Reemplaza nombres, documentos, correos y teléfonos por etiquetas antes de enviar al modelo. */
export function anonymize(text: string): AnonymizeResult {
  const matches: PiiMatch[] = [];
  let redacted = text;

  for (const { type, re } of RULES) {
    redacted = redacted.replace(re, (...args) => {
      const groups = args.at(-1) as Record<string, string | undefined>;
      const pii = groups["pii"] ?? "";
      const ctx = groups["ctx"] ?? "";
      // "soy" con mayúscula inicial obligatoria en el nombre (evita "soy estudiante").
      if (type === "NOMBRE" && !/^[A-ZÁÉÍÓÚÑ]/.test(pii)) return args[0] as string;
      matches.push({ type, value: pii.trim() });
      return `${ctx}[${type}]`;
    });
  }

  return { original: text, redacted, matches };
}
