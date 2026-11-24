export interface SourceDoc {
  id: string;
  file: string;
  title: string;
  issuer: string;
  updated: string;
  pages: number;
  /** Fragmento citado, página incluida. */
  excerpt: { page: number; section: string; text: string };
}

export interface KnowledgeEntry {
  id: string;
  match: RegExp;
  /** Texto de respuesta. Las marcas [1], [2] citan las fuentes en orden. */
  answer: string[];
  sources: SourceDoc[];
}

const DOCS = {
  calendario: {
    id: "calendario",
    file: "calendario-academico-2027.pdf",
    title: "Calendario académico 2027",
    issuer: "Vicerrectoría Académica",
    updated: "Octubre 2026",
    pages: 6,
    excerpt: {
      page: 2,
      section: "Periodo 2027-1",
      text: "Las inscripciones de asignaturas para estudiantes antiguos se realizarán del 11 al 22 de enero de 2027 a través del portal académico. Las clases inician el 1 de febrero de 2027.",
    },
  },
  reglamento: {
    id: "reglamento",
    file: "reglamento-estudiantil.pdf",
    title: "Reglamento estudiantil",
    issuer: "Consejo Superior",
    updated: "Marzo 2025",
    pages: 48,
    excerpt: {
      page: 14,
      section: "Artículo 22. Ajustes de inscripción",
      text: "El estudiante podrá adicionar o cancelar asignaturas durante las dos primeras semanas de clase, siempre que no supere el máximo de créditos autorizado para su programa.",
    },
  },
  tramites: {
    id: "tramites",
    file: "guia-tramites-registro.pdf",
    title: "Guía de trámites de Registro Académico",
    issuer: "Oficina de Registro",
    updated: "Agosto 2026",
    pages: 12,
    excerpt: {
      page: 5,
      section: "Certificados y constancias",
      text: "Los certificados de estudio se solicitan en el portal académico, sección Trámites. Se expiden en formato digital con firma electrónica en un plazo máximo de 3 días hábiles.",
    },
  },
  portal: {
    id: "portal",
    file: "manual-portal-estudiantes.pdf",
    title: "Manual del portal de estudiantes",
    issuer: "Dirección de Tecnología",
    updated: "Julio 2026",
    pages: 20,
    excerpt: {
      page: 8,
      section: "Actualización de datos personales",
      text: "Para actualizar correo y teléfono ingresa a Mi perfil > Datos de contacto. Los cambios en el documento de identidad requieren validación presencial en Registro.",
    },
  },
  biblioteca: {
    id: "biblioteca",
    file: "reglamento-biblioteca.pdf",
    title: "Reglamento de la biblioteca",
    issuer: "Sistema de Bibliotecas",
    updated: "Febrero 2026",
    pages: 9,
    excerpt: {
      page: 3,
      section: "Horarios de atención",
      text: "La biblioteca central atiende de lunes a viernes de 7:00 a. m. a 9:00 p. m. y los sábados de 8:00 a. m. a 2:00 p. m. Los libros se prestan por 8 días renovables una vez.",
    },
  },
} satisfies Record<string, SourceDoc>;

/** Consultas que se responden con documentos de respaldo. */
export const KNOWLEDGE: KnowledgeEntry[] = [
  {
    id: "inscripciones",
    match: /\b(inscripci[oó]n|inscripciones|inscribir|calendario|semestre|clases inician|inicio de clases|cancelar (una )?asignatura|adicionar)\b/i,
    answer: [
      "Para el periodo **2027-1**, las inscripciones de asignaturas para estudiantes antiguos van del **11 al 22 de enero de 2027** y se hacen desde el portal académico [1]. Las clases empiezan el **1 de febrero**.",
      "Si después necesitas ajustar tu horario, puedes adicionar o cancelar asignaturas durante las dos primeras semanas de clase, sin superar el máximo de créditos de tu programa [2].",
    ],
    sources: [DOCS.calendario, DOCS.reglamento],
  },
  {
    id: "certificados",
    match: /\b(certificado|certificados|constancia|constancias)\b/i,
    answer: [
      "Puedes pedir tu certificado de estudios en el **portal académico → Trámites** [1]. Llega en formato digital con firma electrónica en un máximo de **3 días hábiles**.",
      "Si necesitas actualizar tus datos antes de solicitarlo, hazlo en **Mi perfil → Datos de contacto** [2].",
    ],
    sources: [DOCS.tramites, DOCS.portal],
  },
  {
    id: "datos",
    match: /\b(actualizar|cambiar|corregir) (mis )?(datos|correo|tel[eé]fono|informaci[oó]n de contacto)\b/i,
    answer: [
      "Puedes actualizar tu correo y tu teléfono en el portal: **Mi perfil → Datos de contacto** [1].",
      "Por seguridad, Aura no guarda ni envía tus datos personales al modelo. Si lo que necesitas cambiar es tu documento de identidad, debes hacerlo presencialmente en Registro.",
    ],
    sources: [DOCS.portal],
  },
  {
    id: "biblioteca",
    match: /\b(biblioteca|libros?|pr[eé]stamo de libros)\b/i,
    answer: [
      "La biblioteca central abre de **lunes a viernes de 7:00 a. m. a 9:00 p. m.** y los **sábados de 8:00 a. m. a 2:00 p. m.** [1].",
      "Los libros se prestan por 8 días y puedes renovarlos una vez.",
    ],
    sources: [DOCS.biblioteca],
  },
];

/** Respuestas generales sin documentos de respaldo. */
export const GENERAL_ANSWERS: { match: RegExp; answer: string[] }[] = [
  {
    match: /\b(estudiar|concentr|organizar|tiempo|ex[aá]menes?|parciales?|consejos?)\b/i,
    answer: [
      "Algunas ideas que suelen funcionar para organizar el estudio:",
      "• Divide el contenido en bloques de 25–40 minutos con pausas cortas.\n• Planea la semana con anticipación y reserva espacio para repasar.\n• Explica el tema en voz alta como si se lo enseñaras a alguien.\n• Duerme bien antes de una evaluación: la memoria lo agradece.",
      "Son recomendaciones generales, no provienen de documentos oficiales de la universidad.",
    ],
  },
];

export const FALLBACK_ANSWER = [
  "No encontré documentos oficiales sobre este tema, así que te doy una orientación general.",
  "Te sugiero revisar el portal académico o escribir a la dependencia responsable para confirmar la información antes de tomar cualquier decisión.",
];

export function findKnowledge(text: string): KnowledgeEntry | null {
  return KNOWLEDGE.find((k) => k.match.test(text)) ?? null;
}

export function findGeneral(text: string): string[] {
  return GENERAL_ANSWERS.find((g) => g.match.test(text))?.answer ?? FALLBACK_ANSWER;
}
