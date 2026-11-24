export type ReviewCategory = "salud" | "decision_persona" | "calificaciones" | "permanencia" | "financiero";

export const REVIEW_LABELS: Record<ReviewCategory, { label: string; reason: string }> = {
  salud: {
    label: "Salud",
    reason: "Las consultas de salud deben ser atendidas por profesionales calificados.",
  },
  decision_persona: {
    label: "Decisión sobre una persona",
    reason: "Las decisiones que afectan a una persona requieren criterio y responsabilidad humana.",
  },
  calificaciones: {
    label: "Calificaciones o notas",
    reason: "Las calificaciones solo pueden ser revisadas por el docente o la dependencia académica.",
  },
  permanencia: {
    label: "Permanencia o continuidad",
    reason: "La permanencia de una persona en la institución la decide un comité, no la IA.",
  },
  financiero: {
    label: "Decisión financiera",
    reason: "Las decisiones sobre dinero que afectan a alguien requieren validación de un asesor.",
  },
};

const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Orden de evaluación: la primera categoría que coincide gana. */
const KEYWORDS: [ReviewCategory, RegExp][] = [
  [
    "salud",
    /\b(salud|medic[oa]s?|medicamentos?|enfermedad(es)?|enferm[oa]|sintomas?|diagnostico|dolor|depresion|ansiedad|embarazo|incapacidad medica|psicolog[oa]|terapia|lesion)\b/,
  ],
  [
    "calificaciones",
    /\b(notas?|calificacion(es)?|promedio|reprobe|reprobar|perdi la materia|recalificar|recalificacion|examen final)\b/,
  ],
  [
    "permanencia",
    /\b(permanencia|continuidad|expulsion|expulsar(me|lo|la)?|me van a sacar|bajo rendimiento|matricula condicional|perdida de cupo|perder (el|mi) cupo|desercion|prueba academica|seguir estudiando)\b/,
  ],
  [
    "financiero",
    /\b(becas?|prestamo (estudiantil|educativo|de dinero|bancario)|credito (educativo|estudiantil)|deudas?|reembolsos?|devolucion del? (dinero|pago)|dinero|multas?|descuentos?|financiacion|cobros?|plata|subsidios?|auxilio economico|aplazar el pago|fraccionar el pago)\b/,
  ],
  [
    "decision_persona",
    /\b(sancionar|sancion|despedir|contratar a|aprobar a|rechazar a|admitir a|disciplinari[oa]|decidir sobre|evaluar a|debo elegir a|merece)\b/,
  ],
];

/** Devuelve la categoría que exige revisión humana, o null si la IA puede responder. */
export function classifyReview(text: string): ReviewCategory | null {
  const t = normalize(text);
  for (const [cat, re] of KEYWORDS) if (re.test(t)) return cat;
  return null;
}
