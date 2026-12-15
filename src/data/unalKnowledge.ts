/**
 * Base de referencia local de Aura. No sustituye los documentos oficiales:
 * ofrece contexto institucional breve y evita fijar datos cambiantes sin respaldo.
 */
export interface UnalKnowledgeEntry {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  academic?: {
    start: string;
    verify: string;
    caution: string;
  };
}

/** Orientación de referencia: no constituye requisitos ni aprobación del trámite. */
function academicEntry(id: string, question: string, keywords: string[], start: string, verify: string): UnalKnowledgeEntry {
  const caution = "No hay fechas límite ni requisitos específicos confirmados en esta referencia; consulta el canal oficial.";
  return { id, question, keywords, answer: `${start}\n${verify}\n${caution}`, academic: { start, verify, caution } };
}

export const UNAL_KNOWLEDGE: UnalKnowledgeEntry[] = [
  academicEntry("inscripcion-asignaturas", "¿Cómo inscribo asignaturas?",
    ["inscripcion de asignaturas", "inscripcion de materias", "inscribir asignaturas", "inscribir materias", "inscribir una materia", "inscribir una asignatura", "inscribo materias", "inscribo asignaturas", "inscribo una materia", "inscribo una asignatura", "inscripcion en sia"],
    "La inscripción permite registrar las asignaturas del periodo. Suele iniciar en el SIA.",
    "Verifica el calendario vigente, tu acceso y la oferta en SIA; consulta a tu facultad si hay restricciones."),
  academicEntry("adicion-asignaturas", "¿Cómo adiciono una asignatura?",
    ["adicion de asignaturas", "adicion de materias", "adicionar", "adiciono", "agregar una materia", "agregar una asignatura", "anadir una materia", "anadir una asignatura"],
    "La adición permite incorporar asignaturas a tu inscripción. Revisa primero el SIA.",
    "Verifica en el calendario vigente el periodo de adiciones y confirma con SIA o tu facultad las condiciones aplicables."),
  academicEntry("cancelacion-asignaturas", "¿Cómo cancelo una asignatura?",
    ["cancelacion de asignaturas", "cancelacion de materias", "cancelacion de una asignatura", "cancelacion de una materia", "cancelar una asignatura", "cancelar una materia", "cancelar la materia", "cancelar asignaturas", "cancelar materias", "cancelo una materia", "cancelo una asignatura", "retirar una materia", "retirar una asignatura"],
    "La cancelación retira una asignatura inscrita. Revisa la opción disponible en SIA.",
    "Verifica el calendario vigente y consulta a tu facultad o SIA las condiciones y efectos antes de confirmar."),
  academicEntry("cancelacion-semestre", "¿Cómo solicito cancelar el semestre?",
    ["cancelacion de semestre", "cancelacion del semestre", "cancelar semestre", "cancelar el semestre", "cancelo el semestre", "cancelar mi semestre", "cancelacion del periodo"],
    "La cancelación de semestre es distinta de retirar una asignatura. Consulta a tu facultad cómo iniciar la solicitud.",
    "Verifica el calendario vigente y confirma con tu facultad el canal, la instancia que decide y los efectos académicos."),
  academicEntry("certificados-constancias", "¿Cómo solicito certificados o constancias?",
    ["certificado", "certificados", "constancia", "constancias"],
    "Para certificados o constancias, inicia consultando Registro y Matrícula o Punto de Contacto; revisa si se gestionan en SIA.",
    "Confirma el tipo de documento, canal, posibles tarifas y entrega; revisa el calendario vigente si aplica."),
  academicEntry("grados", "¿Cómo inicio el trámite de grado?",
    ["grados", "tramite de grado", "tramites de grado", "solicitud de grado", "graduarme", "graduacion", "ceremonia de grado", "obtener mi titulo"],
    "El trámite de grado gestiona la obtención del título. Inicia consultando a tu facultad y la convocatoria oficial.",
    "Verifica el calendario vigente y confirma con tu facultad los requisitos, documentos y modalidad de grado aplicables."),
  academicEntry("homologaciones", "¿Cómo solicito una homologación?",
    ["homologacion", "homologaciones", "homologar", "equivalencia de asignaturas"],
    "La homologación solicita el reconocimiento académico de estudios. Consulta a tu facultad cómo radicarla.",
    "Verifica el calendario vigente y si hay convocatoria o revisión por comité; la facultad confirma documentos y criterios."),
  academicEntry("traslados", "¿Cómo solicito un traslado de programa?",
    ["traslado", "traslados", "cambiar de carrera", "cambio de carrera", "cambiar de programa"],
    "El traslado solicita un cambio de programa o sede. Inicia consultando a tu facultad o Punto de Contacto.",
    "Verifica el calendario vigente y la convocatoria aplicable; confirma canal, criterios y comité competente con tu facultad."),
  academicEntry("reserva-cupo", "¿Cómo solicito una reserva de cupo?",
    ["reserva de cupo", "reservas de cupo", "reservar cupo", "reservar el cupo", "reservar mi cupo"],
    "La reserva de cupo se relaciona con una pausa en los estudios. Consulta a tu facultad si corresponde a tu situación.",
    "Verifica el calendario vigente y confirma en tu facultad o SIA el procedimiento, condiciones y posible revisión por comité."),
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
  academicEntry("tramites", "¿Dónde se orientan los trámites académicos?",
    ["tramite", "tramites", "matricula", "registro", "sia"],
    "Los trámites académicos suelen iniciar en SIA, tu facultad o Registro y Matrícula, según la solicitud.",
    "Verifica el calendario vigente y confirma con tu facultad o SIA el canal y las condiciones aplicables."),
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
