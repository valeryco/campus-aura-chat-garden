/**
 * Base de referencia local de Aura. No sustituye los documentos oficiales:
 * ofrece contexto institucional breve y evita fijar datos cambiantes sin respaldo.
 */
export interface UnalKnowledgeEntry {
  id: "campus" | "bibliotecas" | "tramites" | "calendario" | "bienestar";
  question: string;
  answer: string;
  keywords: string[];
}

export const UNAL_KNOWLEDGE: UnalKnowledgeEntry[] = [
  {
    id: "campus",
    question: "¿Cuáles son los campus principales de la Sede Medellín?",
    answer:
      "El Volador es el campus principal de la Universidad Nacional de Colombia, Sede Medellín. La Facultad de Minas, ubicada en el campus Robledo, es el otro espacio académico principal de la Sede.",
    keywords: ["campus principal", "el volador", "facultad de minas", "campus", "minas"],
  },
  {
    id: "bibliotecas",
    question: "¿Qué bibliotecas pueden usar los estudiantes de la Sede Medellín?",
    answer:
      "La Biblioteca Efe Gómez está en El Volador y la Biblioteca Hernán Garcés está en el campus Robledo, donde se ubica la Facultad de Minas. Los servicios, horarios y condiciones de préstamo deben confirmarse en los canales oficiales de Bibliotecas UNAL.",
    keywords: ["biblioteca", "bibliotecas", "efe gomez", "hernan garces", "prestamo de libros"],
  },
  {
    id: "tramites",
    question: "¿Dónde se orientan los trámites académicos?",
    answer:
      "Los trámites académicos se orientan mediante el SIA, la secretaría de la facultad y la División de Registro y Matrícula, según el caso. Los requisitos, tarifas y plazos deben verificarse en el canal oficial correspondiente antes de iniciar o pagar un trámite.",
    keywords: ["tramite", "tramites", "certificado", "matricula", "registro", "sia"],
  },
  {
    id: "calendario",
    question: "¿Dónde se consulta el calendario académico de la Sede Medellín?",
    answer:
      "El calendario académico depende del periodo y del nivel de estudios. Debe consultarse la versión vigente publicada por la Secretaría de Sede y, cuando aplique, el acuerdo del Consejo de Sede; no se deben trasladar fechas de otro periodo.",
    keywords: ["calendario", "periodo academico", "semestre", "fechas academicas", "inicio de clases"],
  },
  {
    id: "bienestar",
    question: "¿Qué apoyo ofrece Bienestar Universitario?",
    answer:
      "Bienestar Universitario de la Sede Medellín orienta a los estudiantes sobre actividades y servicios de acompañamiento, cultura y actividad física. La programación, los requisitos y los horarios deben confirmarse en sus canales oficiales.",
    keywords: ["bienestar", "bienestar universitario", "deporte", "cultura", "gimnasio", "actividades estudiantiles"],
  },
];
