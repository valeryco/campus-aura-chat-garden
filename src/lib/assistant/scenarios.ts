export interface Scenario {
  id: string;
  n: number;
  title: string;
  description: string;
  prompt: string;
  forceError?: boolean;
  newChatOnly?: boolean;
}

export const SCENARIOS: Scenario[] = [
  {
    id: "sources",
    n: 1,
    title: "Respuesta con fuentes",
    description: "Aura responde con documentos reales de la Universidad y sus enlaces.",
    prompt: "¿Cuándo empiezan las clases del semestre 2027-1?",
  },
  {
    id: "no-sources",
    n: 2,
    title: "Respuesta sin fuentes",
    description: "No hay documentos oficiales: la respuesta se marca como no verificada.",
    prompt: "¿Qué consejos me das para organizar mi tiempo de estudio en parciales?",
  },
  {
    id: "human",
    n: 3,
    title: "Requiere revisión humana",
    description: "Tema sensible: Aura no responde y ofrece contactar a una persona.",
    prompt: "Saqué 2.8 en el examen final, ¿me pueden subir la nota para no perder la materia?",
  },
  {
    id: "pii",
    n: 4,
    title: "Datos personales",
    description: "Nombre, documento, correo y teléfono se ocultan antes de enviar.",
    prompt:
      "Hola, me llamo Laura Gómez, mi cédula es 1.023.456.789. ¿Cómo pido un certificado de estudios? Mi correo es lgomez@unal.edu.co y mi teléfono 300 123 4567",
  },
  {
    id: "error",
    n: 5,
    title: "Error al procesar",
    description: "La consulta falla y puedes intentar de nuevo.",
    prompt: "¿Cuál es el horario de la Biblioteca Efe Gómez?",
    forceError: true,
  },
  {
    id: "history",
    n: 6,
    title: "Nuevo chat e historial",
    description: "Abre un chat vacío y revisa conversaciones anteriores.",
    prompt: "",
    newChatOnly: true,
  },
  {
    id: "discrepancy",
    n: 7,
    title: "Fuentes con diferencias",
    description: "Dos documentos oficiales no coinciden: Aura lo señala y prioriza la norma de la Sede.",
    prompt: "¿Cuándo terminan las clases este semestre 2026-2?",
  },
  {
    id: "insufficient",
    n: 8,
    title: "Información insuficiente",
    description: "No hay datos oficiales suficientes: Aura lo dice y no inventa.",
    prompt: "¿Cuál es el menú del restaurante universitario hoy?",
  },
];
