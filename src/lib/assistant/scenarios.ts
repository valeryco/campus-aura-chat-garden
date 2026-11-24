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
    description: "Aura responde citando documentos oficiales.",
    prompt: "¿Cuándo son las inscripciones de asignaturas para el próximo semestre?",
  },
  {
    id: "no-sources",
    n: 2,
    title: "Respuesta sin fuentes",
    description: "No hay documentos de respaldo: el aviso cambia.",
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
      "Hola, me llamo Laura Gómez, mi cédula es 1.023.456.789. ¿Cómo actualizar mis datos? Mi correo es laura.gomez@mail.com y mi teléfono 300 123 4567",
  },
  {
    id: "error",
    n: 5,
    title: "Error al procesar",
    description: "La consulta falla y puedes intentar de nuevo.",
    prompt: "¿Cómo solicito un certificado de estudios?",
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
];
