import type { Notice } from "./types";

export type SourceKind = "pagina" | "pdf" | "normativa";

/** Fuente institucional real de la Universidad Nacional de Colombia. */
export interface SourceDoc {
  id: string;
  /** Nombre corto que aparece en la tarjeta y en el aviso de confiabilidad. */
  file: string;
  title: string;
  url: string;
  kind: SourceKind;
  issuer: string;
  /** Fecha de publicación o periodo que cubre. */
  updated: string;
  status?: "vigente" | "modificado" | "derogado";
  /** Fragmento literal usado para responder. */
  excerpt: { section: string; text: string };
}

export interface KnowledgeEntry {
  id: string;
  match: RegExp;
  /** Texto de respuesta. Las marcas [1], [2] citan las fuentes en orden. */
  answer: string[];
  sources: SourceDoc[];
  notices?: Notice[];
  unverified?: string[];
}

export interface Link {
  label: string;
  url: string;
}

export const PORTALS = {
  sede: { label: "Portal Sede Medellín", url: "https://medellin.unal.edu.co/" },
  contacto: { label: "Punto de Contacto", url: "https://puntodecontacto.medellin.unal.edu.co/" },
  sia: { label: "SIA", url: "https://sia.unal.edu.co/" },
  legal: { label: "Régimen Legal UNAL", url: "https://legal.unal.edu.co/rlunal/home/index.jsp" },
  calendarios: {
    label: "Calendarios de la Sede",
    url: "https://old-sede.medellin.unal.edu.co/~secresed/index.php/documentos-oficiales/calendarios-academicos.html",
  },
} satisfies Record<string, Link>;

/** Fuentes verificadas el 24 de noviembre de 2026. */
export const DOCS = {
  calNacional: {
    id: "cal-nacional",
    file: "Calendario académico nacional · Posgrados UNAL",
    title: "Calendario académico — Dirección Nacional de Programas de Posgrado",
    url: "https://posgrados.unal.edu.co/calendario/",
    kind: "pagina",
    issuer: "Universidad Nacional de Colombia",
    updated: "Periodos 2026-2, 2027-1 y 2027-2",
    status: "vigente",
    excerpt: {
      section: "Período Académico 2027-1",
      text: "Inscripción de asignaturas: hasta el 31 de enero. Iniciación de clases: febrero 1. Semana Santa: marzo 22 al 26. Finalización de clases: mayo 29. Reporte del 100% de calificaciones al SIA: hasta las 5 p.m. del 4 de junio.",
    },
  },
  res1183: {
    id: "res-1183-2026",
    file: "Resolución 1183 de 2026 de Rectoría",
    title: "Resolución 1183 de 2026 — Calendario Académico 2027",
    url: "https://legal.unal.edu.co/rlunal/home/doc.jsp?d_i=116931",
    kind: "normativa",
    issuer: "Rectoría · Universidad Nacional de Colombia",
    updated: "2026",
    status: "vigente",
    excerpt: {
      section: "Objeto",
      text: "Por la cual se establece el Calendario Académico de la Universidad Nacional de Colombia para el primer y segundo períodos académicos del año 2027.",
    },
  },
  calSede: {
    id: "cal-sede",
    file: "Calendarios académicos · Secretaría de Sede Medellín",
    title: "Calendarios académicos — Secretaría de Sede Medellín",
    url: "https://old-sede.medellin.unal.edu.co/~secresed/index.php/documentos-oficiales/calendarios-academicos.html",
    kind: "pagina",
    issuer: "Secretaría de Sede Medellín",
    updated: "Último periodo publicado: 2026-2S",
    status: "vigente",
    excerpt: {
      section: "Periodo 2026-2S",
      text: "PREGRADO — Acuerdo 008 de 2026 del Consejo de Sede (31 de julio). POSGRADO — Acuerdo 009 de 2026 del Consejo de Sede (31 de julio); Acuerdo 011 de 2026 del Consejo de Sede (31 de julio) Modifica Acuerdo 009 de 2026.",
    },
  },
  calSede2026_1: {
    id: "cal-sede-2026-1",
    file: "Calendarios 2026-1S · Secretaría de Sede Medellín",
    title: "Calendarios académicos 2026-1S — Secretaría de Sede Medellín",
    url: "https://old-sede.medellin.unal.edu.co/~secresed/index.php/documentos-oficiales/calendarios-academicos.html",
    kind: "pagina",
    issuer: "Secretaría de Sede Medellín",
    updated: "Periodo 2026-1S",
    status: "modificado",
    excerpt: {
      section: "Periodo 2026-1S · Pregrado",
      text: "Acuerdo 017 de 2025 del Consejo de Sede (21 de noviembre). Acuerdo 001 de 2026 del Consejo de Sede (10 de abril) Modifica Acuerdo 017 de 2025. Acuerdo 003 de 2026 del Consejo de Sede (21 de abril) Modifica Acuerdo 017 de 2025 y deroga Acuerdo 001 de 2026.",
    },
  },
  res346: {
    id: "res-346-2026",
    file: "Calendario nacional 2026-2 (Resolución 346 de 2026)",
    title: "Calendario académico nacional 2026-2 — Resolución 346 de 2026",
    url: "https://posgrados.unal.edu.co/calendario/",
    kind: "pagina",
    issuer: "Universidad Nacional de Colombia",
    updated: "Periodo 2026-2",
    status: "vigente",
    excerpt: {
      section: "Período Académico 2026-2",
      text: "Inscripción de asignaturas: hasta el 23 de agosto. Iniciación de clases: agosto 24. Finalización de clases: diciembre 12. Reporte del 100% de calificaciones al SIA: hasta las 8 p.m. del 18 de diciembre.",
    },
  },
  acu009: {
    id: "acu-009-2026",
    file: "Acuerdo 009 de 2026 del Consejo de Sede · Posgrado 2026-2S",
    title: "Calendario académico de posgrado 2026-2S — Sede Medellín",
    url: "https://cienciashumanasyeconomicas.medellin.unal.edu.co/formacion/posgrados/calendario-academico",
    kind: "pagina",
    issuer: "Facultad de Ciencias Humanas y Económicas · Sede Medellín",
    updated: "Periodo 2026-2S",
    status: "vigente",
    excerpt: {
      section: "Fechas clave · Posgrado 2026-2S",
      text: "El calendario académico está establecido en el Acuerdo 009 de 2026 del Consejo de Sede. Inicio de clases: 27 de agosto de 2026. Adición y cancelación de asignaturas: hasta el 10 de septiembre de 2026. Finalización de clases: hasta el 17 de diciembre de 2026.",
    },
  },
  certificados: {
    id: "certificados",
    file: "Solicitud de Certificados · Registro y Matrícula",
    title: "Solicitud de Certificados — División de Registro y Matrícula, Sede Medellín",
    url: "https://registroymatricula.medellin.unal.edu.co/solicituddecertificados.html",
    kind: "pagina",
    issuer: "División de Registro y Matrícula · Sede Medellín",
    updated: "Sin fecha de actualización visible",
    excerpt: {
      section: "Solicitud de Certificado",
      text: "Para realizar el pago del certificado, debe ingresar a https://pagovirtual.unal.edu.co/index.php y luego selecciona el Catálogo de Servicios SEDE MEDELLIN / luego dar clic en VER PORTAFOLIO DE SERVICIOS / luego se ubica en el cuadro CERTIFICADOS PREGRADO/POSGRADO […] da clic en AGREGAR.",
    },
  },
  puntoContacto: {
    id: "punto-contacto",
    file: "Punto de Contacto · Sede Medellín",
    title: "Punto de Contacto — Universidad Nacional de Colombia, Sede Medellín",
    url: "https://puntodecontacto.medellin.unal.edu.co/",
    kind: "pagina",
    issuer: "Sede Medellín",
    updated: "Consultado en noviembre de 2026",
    status: "vigente",
    excerpt: {
      section: "Trámites y Certificados",
      text: "Realiza tus consultas y resuelve tus dudas como estudiante de pregrado, posgrado, extensión o egresado de la Universidad Nacional de Colombia Sede Medellín. Certificados estudiantiles: entérate que puedes solicitar desde la División de Registro y Matrícula, además de las condiciones de este servicio.",
    },
  },
  bibliotecas: {
    id: "bibliotecas-sede",
    file: "Bibliotecas en la sede · Bibliotecas UNAL",
    title: "Bibliotecas en la sede Medellín — Sistema Nacional de Bibliotecas",
    url: "https://bibliotecas.unal.edu.co/sede-medellin/acerca-de/bibliotecas-en-la-sede",
    kind: "pagina",
    issuer: "Sistema Nacional de Bibliotecas · UNAL",
    updated: "Consultado en noviembre de 2026",
    status: "vigente",
    excerpt: {
      section: "Biblioteca Efe Gómez",
      text: "Ubicación en el campus: Bloque 41, Núcleo El Volador. Ingreso: Libre acceso. Horarios de atención: Lunes a Jueves: 7:00 a.m. a 6:50 p.m. Viernes: 7:00 a.m. a 3:50 p.m. Sábado: 8:00 a.m. a 12:50 p.m.",
    },
  },
  bibContacto: {
    id: "bibliotecas-contacto",
    file: "Contáctenos · Bibliotecas Sede Medellín",
    title: "Contáctenos — Bibliotecas UNAL Sede Medellín",
    url: "https://bibliotecas.unal.edu.co/sede-medellin/acerca-de/contactenos",
    kind: "pagina",
    issuer: "División de Bibliotecas · Sede Medellín",
    updated: "Consultado en noviembre de 2026",
    status: "vigente",
    excerpt: {
      section: "Préstamo y devolución de material bibliográfico",
      text: "Biblioteca Efe Gómez - Campus El Volador. Correo electrónico bibprestamo_med@unal.edu.co. Teléfonos: 6044309791 - 6044309785. Biblioteca Hernán Garcés - Campus Robledo. Teléfonos: 6044255003 - 6044255024.",
    },
  },
  idiomas: {
    id: "idiomas",
    file: "Programa de Formación en Lengua Extranjera · Centro de Idiomas",
    title: "Programa de Formación en Lengua Extranjera — Centro de Idiomas, Sede Medellín",
    url: "https://centrodeidiomas.medellin.unal.edu.co/es/programa-de-formacion-en-lengua-extranjera.html",
    kind: "pagina",
    issuer: "Centro de Idiomas · Sede Medellín",
    updated: "Sin fecha visible · cita el Acuerdo 102 de 2013 del CSU",
    status: "vigente",
    excerpt: {
      section: "Programa de Formación en Lengua Extranjera",
      text: "Este programa está dirigido a todos los estudiantes de pregrado de la sede, quienes, para obtener su título, deben acreditar suficiencia en inglés. Para llevar a cabo el programa completo, el estudiante dispone de 12 créditos adicionales a los estipulados para el programa curricular.",
    },
  },
  solicitudes2026_2: {
    id: "solicitudes-2026-2",
    file: "Fechas para solicitudes estudiantiles de pregrado 2026-2S (PDF)",
    title: "Fechas para solicitudes estudiantiles académicas de pregrado — Periodo 2026-2S",
    url: "https://arquitectura.medellin.unal.edu.co/files/Pagina%20wed/Pagina%20Principal/Secretaria%20de%20facultad/Tramites%20estudiantiles/20260706%20-%202S%20solicitudes%20estudiantiles%20Pregrado%20%20.pdf",
    kind: "pdf",
    issuer: "Consejo de Sede Medellín (Acuerdo 003 de 2026) · publicado por la Facultad de Arquitectura",
    updated: "Periodo 2026-2S",
    status: "vigente",
    excerpt: {
      section: "Solicitudes estudiantiles 2026-2S",
      text: "Solicitud de doble titulación para el periodo académico 2026-2S: hasta el 30 de abril de 2026. Solicitud de traslado de programa curricular para el periodo académico 2026-2S: hasta el 14 de mayo de 2026. Solicitud para demostrar suficiencia en lengua extranjera por medio de certificado: hasta el 28 de mayo de 2026.",
    },
  },
  traslado: {
    id: "traslado-minas",
    file: "Solicitud de Traslado · Facultad de Minas",
    title: "Solicitud de Traslado — Gestión de Asuntos Estudiantiles, Facultad de Minas",
    url: "https://minas.medellin.unal.edu.co/estudiantes/gestion-de-asuntos-estudiantiles/gae-solicitudes-estudiantiles/gae-solicitud-traslado",
    kind: "pagina",
    issuer: "Facultad de Minas · Sede Medellín",
    updated: "Sin fecha visible",
    status: "vigente",
    excerpt: {
      section: "Pasos de la solicitud",
      text: "Verificar los cupos asignados a Traslado para cada plan de estudios en la oferta de cupos definidos. Escribir en los comentarios de la solicitud las razones por las cuales realiza la solicitud.",
    },
  },
  cancelacion: {
    id: "tramites-arquitectura",
    file: "Trámites Estudiantiles · Facultad de Arquitectura",
    title: "Trámites Estudiantiles — Secretaría de Facultad de Arquitectura",
    url: "https://arquitectura.medellin.unal.edu.co/secretaria-de-facultad/tramites-estudiantiles",
    kind: "pagina",
    issuer: "Secretaría de Facultad de Arquitectura · Sede Medellín",
    updated: "Sin fecha visible",
    status: "vigente",
    excerpt: {
      section: "Cancelación de asignaturas",
      text: "A través de www.sia.unal.edu.co por «Cancelación en línea» el estudiante podrá retirar libremente asignaturas con descuento de créditos.",
    },
  },
  deporte: {
    id: "bienestar-deporte",
    file: "Actividad Física y Deporte · Bienestar Universitario",
    title: "Sección de Actividad Física y Deporte — Bienestar Universitario Sede Medellín",
    url: "https://bienestaruniversitario.medellin.unal.edu.co/secciones/actividad-fisica-y-deporte",
    kind: "pagina",
    issuer: "Bienestar Universitario · Sede Medellín",
    updated: "7 de septiembre de 2026",
    status: "vigente",
    excerpt: {
      section: "Actividad Física y Deporte",
      text: "Promueve la práctica de actividades de carácter recreativo, formativo y competitivo como parte del desarrollo humano integral de la comunidad universitaria.",
    },
  },
  cultura: {
    id: "bienestar-cultura",
    file: "Actividades Sección de Cultura · Bienestar Universitario",
    title: "Actividades Sección de Cultura — Bienestar Universitario Sede Medellín",
    url: "https://bienestaruniversitario.medellin.unal.edu.co/actividades-seccion-de-cultura",
    kind: "pagina",
    issuer: "Bienestar Universitario · Sede Medellín",
    updated: "Programación 2026",
    status: "vigente",
    excerpt: {
      section: "Mil Años de la Música",
      text: "Últimos miércoles de cada mes a las 6:00 p. m. (Auditorio Gerardo Molina).",
    },
  },
  directorio: {
    id: "directorio",
    file: "Directorio Telefónico · Sede Medellín",
    title: "Directorio Telefónico de la Sede Medellín",
    url: "https://old-sede.medellin.unal.edu.co/directoriotelefonico.html",
    kind: "pagina",
    issuer: "Sede Medellín",
    updated: "Sin fecha visible",
    status: "vigente",
    excerpt: {
      section: "Conmutadores",
      text: "Campus El Volador y del Río: 430 90 00. Campus Robledo: 425 50 00.",
    },
  },
  estatuto: {
    id: "estatuto-estudiantil",
    file: "Acuerdo 008 de 2008 del CSU · Estatuto Estudiantil",
    title: "Acuerdo 008 de 2008 del Consejo Superior Universitario — Estatuto Estudiantil",
    url: "https://www.legal.unal.edu.co/rlunal/home/doc.jsp?d_i=34983",
    kind: "normativa",
    issuer: "Consejo Superior Universitario",
    updated: "15 de abril de 2008",
    status: "vigente",
    excerpt: {
      section: "Objeto",
      text: "Por el cual se adopta el Estatuto Estudiantil de la Universidad Nacional de Colombia en sus disposiciones Académicas. Artículo 15: Cancelación de asignaturas. Artículo 18: Cancelación del periodo académico. Artículo 39: Traslados.",
    },
  },
} satisfies Record<string, SourceDoc>;

/** Consultas que se responden con fuentes institucionales reales. */
export const KNOWLEDGE: KnowledgeEntry[] = [
  {
    id: "calendario-2027-1",
    match: /\b(2027|pr[oó]ximo semestre|siguiente semestre|inscripci[oó]n de asignaturas|inscripciones|empiezan las clases|inician las clases|inicio de clases)\b/i,
    answer: [
      "Según el calendario académico nacional para **2027-1**, la inscripción de asignaturas va **hasta el 31 de enero** y las clases **inician el 1 de febrero de 2027**. La finalización de clases está prevista para el **29 de mayo** [1].",
      "Ese calendario fue establecido por la **Resolución 1183 de 2026 de Rectoría** [2].",
    ],
    sources: [DOCS.calNacional, DOCS.res1183, DOCS.calSede],
    notices: [
      {
        type: "vigencia",
        text: "En la página de calendarios de la Secretaría de Sede, el último periodo publicado para Medellín es **2026-2S** [3]. El calendario detallado de la Sede para 2027-1S puede fijar fechas propias: confírmalas cuando el Consejo de Sede lo publique.",
      },
    ],
  },
  {
    id: "calendario-2026-2",
    match: /\b(2026-?2|este semestre|semestre actual|terminan las clases|fin de clases|finalizaci[oó]n de clases|cu[aá]ndo terminan)\b/i,
    answer: [
      "Para el periodo **2026-2S** en la Sede Medellín, el calendario de posgrado (Acuerdo 009 de 2026 del Consejo de Sede) fija la **finalización de clases hasta el 17 de diciembre de 2026** [1].",
      "El calendario de pregrado de la Sede para este periodo es el **Acuerdo 008 de 2026 del Consejo de Sede** [2]; no pude leer sus fechas en detalle, así que te recomiendo abrir el documento.",
    ],
    sources: [DOCS.acu009, DOCS.calSede, DOCS.res346],
    notices: [
      {
        type: "discrepancia",
        text: "El calendario nacional 2026-2 indica inicio de clases el **24 de agosto** y finalización el **12 de diciembre** [3], mientras que el calendario de posgrado de la Sede Medellín indica **27 de agosto** y **17 de diciembre** [1]. Para la Sede Medellín prima el calendario detallado aprobado por su Consejo de Sede.",
      },
    ],
  },
  {
    id: "calendario-2026-1",
    match: /\b(2026-?1|primer semestre de 2026|acuerdo 001|acuerdo 003|acuerdo 017)\b/i,
    answer: [
      "El calendario de pregrado **2026-1S** de la Sede Medellín se estableció con el **Acuerdo 017 de 2025** del Consejo de Sede y luego fue modificado [1].",
      "La versión que debes tomar como vigente es la del **Acuerdo 003 de 2026** (21 de abril), que modifica el Acuerdo 017 de 2025 y **deroga el Acuerdo 001 de 2026** [1].",
    ],
    sources: [DOCS.calSede2026_1],
    notices: [
      {
        type: "vigencia",
        text: "El **Acuerdo 001 de 2026** fue derogado: no uses sus fechas aunque todavía aparezca publicado [1].",
      },
    ],
  },
  {
    id: "certificados",
    match: /\b(certificado|certificados|constancia|constancias)\b/i,
    answer: [
      "La División de Registro y Matrícula indica que el certificado se paga en **pagovirtual.unal.edu.co** → Catálogo de Servicios **SEDE MEDELLIN** → **Ver portafolio de servicios** → cuadro **Certificados pregrado/posgrado** → **Agregar**, y luego diligencias el formulario eligiendo el certificado que necesitas [1].",
      "Al pagar, registra tu **correo institucional** (usuario@unal.edu.co). Si no lo tienes, usa tu correo personal y envía desde él una copia de tu documento a certificados_med@unal.edu.co [1].",
      "También puedes consultar el trámite y sus condiciones en **Punto de Contacto** de la Sede [2].",
    ],
    sources: [DOCS.certificados, DOCS.puntoContacto],
    notices: [
      {
        type: "vigencia",
        text: "La página de Registro y Matrícula no muestra fecha de actualización y no publica tarifas ni plazos de entrega [1]. Confirma el procedimiento vigente en Punto de Contacto antes de pagar [2].",
      },
    ],
  },
  {
    id: "biblioteca",
    match: /\b(biblioteca|bibliotecas|efe g[oó]mez|hern[aá]n garc[eé]s|pr[eé]stamo de libros)\b/i,
    answer: [
      "La **Biblioteca Efe Gómez** (Bloque 41, Núcleo El Volador) atiende de **lunes a jueves de 7:00 a. m. a 6:50 p. m.**, **viernes de 7:00 a. m. a 3:50 p. m.** y **sábados de 8:00 a. m. a 12:50 p. m.** El ingreso es libre [1].",
      "Para préstamo y devolución puedes escribir a bibprestamo_med@unal.edu.co o llamar al 604 430 9791. En el Campus Robledo está la **Biblioteca Hernán Garcés**, teléfono 604 425 5003 [2].",
    ],
    sources: [DOCS.bibliotecas, DOCS.bibContacto],
    unverified: [
      "Algunos directorios externos publican horarios distintos para la Biblioteca Efe Gómez. No son fuentes de la Universidad, así que no se tuvieron en cuenta.",
    ],
  },
  {
    id: "ingles",
    match: /\b(ingl[eé]s|lengua extranjera|suficiencia|idiomas?)\b/i,
    answer: [
      "Para obtener el título, todos los estudiantes de pregrado de la Sede deben **acreditar suficiencia en inglés**. El Programa de Formación en Lengua Extranjera del Centro de Idiomas tiene cuatro niveles y dispone de **12 créditos adicionales** a los de tu plan de estudios [1].",
      "La suficiencia también puede demostrarse **con un certificado**. Para el periodo 2026-2S, esa solicitud se recibió **hasta el 28 de mayo de 2026** [2].",
    ],
    sources: [DOCS.idiomas, DOCS.solicitudes2026_2],
    notices: [
      {
        type: "vigencia",
        text: "Las fechas citadas corresponden a solicitudes **para 2026-2S** y ya vencieron [2]. Las de 2027-1S se fijarán en el calendario de solicitudes de ese periodo.",
      },
    ],
  },
  {
    id: "traslado",
    match: /\b(traslado|trasladarme|cambiar(me)? de (carrera|programa)|doble titulaci[oó]n)\b/i,
    answer: [
      "Para **2026-2S**, la solicitud de **traslado de programa curricular** se recibió hasta el **14 de mayo de 2026** y la de **doble titulación** hasta el **30 de abril de 2026** [1].",
      "En la Facultad de Minas, el trámite pide **verificar los cupos asignados a traslado** para cada plan de estudios y escribir en la solicitud las razones por las que la haces [2].",
    ],
    sources: [DOCS.solicitudes2026_2, DOCS.traslado, DOCS.estatuto],
    notices: [
      {
        type: "vigencia",
        text: "Estas fechas ya vencieron. Los requisitos completos (créditos, avance y promedio) están en la normativa, como el Estatuto Estudiantil [3]; no los resumo porque no pude verificar su texto consolidado.",
      },
    ],
  },
  {
    id: "cancelacion",
    match: /\b(cancelar|cancelaci[oó]n|retirar) (una |la |mis |de )?(asignatura|materia)s?\b/i,
    answer: [
      "Puedes cancelar asignaturas en el **SIA** (www.sia.unal.edu.co), opción **«Cancelación en línea»**, con descuento de créditos [1].",
      "La cancelación de asignaturas está regulada en el **artículo 15 del Estatuto Estudiantil** [2]. Revisa en el calendario de tu periodo hasta qué fecha está abierta.",
    ],
    sources: [DOCS.cancelacion, DOCS.estatuto],
  },
  {
    id: "bienestar",
    match: /\b(bienestar|deportes?|gimnasio|actividad f[ií]sica|cultura|culturales|m[uú]sica)\b/i,
    answer: [
      "Bienestar Universitario de la Sede ofrece actividades **recreativas, formativas y competitivas** en la Sección de Actividad Física y Deporte [1].",
      "En cultura, por ejemplo, **Mil Años de la Música** se presenta los **últimos miércoles de cada mes a las 6:00 p. m.** en el Auditorio Gerardo Molina [2].",
    ],
    sources: [DOCS.deporte, DOCS.cultura],
  },
  {
    id: "contacto",
    match: /\b(tel[eé]fono de la (sede|universidad)|conmutador|directorio|contactar a la (sede|universidad)|n[uú]mero de la (sede|universidad))\b/i,
    answer: [
      "Los conmutadores de la Sede Medellín son **604 430 90 00** para los campus El Volador y del Río, y **604 425 50 00** para el Campus Robledo [1].",
      "Para trámites estudiantiles, Punto de Contacto reúne las consultas de pregrado, posgrado y egresados [2].",
    ],
    sources: [DOCS.directorio, DOCS.puntoContacto],
  },
];

/** Orientación general sin respaldo institucional: se marca como no verificada. */
export const GENERAL_ANSWERS: { match: RegExp; answer: string[]; suggestions?: Link[] }[] = [
  {
    match: /\b(estudiar|concentr|organizar|tiempo|ex[aá]menes?|parciales?|consejos?)\b/i,
    answer: [
      "No encontré documentos de la Universidad sobre este tema. Estas son recomendaciones generales:",
      "• Divide el contenido en bloques de 25 a 40 minutos con pausas cortas.\n• Planea la semana con anticipación y reserva tiempo para repasar.\n• Explica el tema en voz alta como si se lo enseñaras a alguien.\n• Duerme bien antes de una evaluación.",
    ],
    suggestions: [PORTALS.contacto],
  },
];

/** Cuando no hay información suficiente, se dice claramente y no se inventa una respuesta. */
export const INSUFFICIENT = {
  answer: [
    "No encontré información suficiente sobre esto en las fuentes oficiales de la Universidad Nacional, Sede Medellín, así que prefiero no darte una respuesta que no pueda respaldar.",
    "Puedes consultarlo directamente en los canales oficiales:",
  ],
  suggestions: [PORTALS.sede, PORTALS.contacto, PORTALS.legal] as Link[],
};

export function findKnowledge(text: string): KnowledgeEntry | null {
  return KNOWLEDGE.find((k) => k.match.test(text)) ?? null;
}

export function findGeneral(text: string) {
  return GENERAL_ANSWERS.find((g) => g.match.test(text)) ?? null;
}
