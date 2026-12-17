import { describe, expect, it } from "vitest";
import { sourcesDisclaimer } from "./disclaimers";
import { makeUserMessage, needsModel, respond, withModelText } from "./engine";
import { UNAL_KNOWLEDGE } from "@/data/unalKnowledge";
import { PORTALS } from "./knowledge";
import { findUnalKnowledge } from "./local-knowledge";

describe("base de referencia Aura", () => {
  it("reconoce una consulta sobre El Volador", () => {
    expect(findUnalKnowledge("¿El Volador es el campus principal?")?.id).toBe("campus");
  });

  it("no asigna contexto institucional a una pregunta general sin coincidencia", () => {
    expect(findUnalKnowledge("¿Por qué el cielo es azul?")).toBeNull();
  });

  it("marca como referencia una respuesta que sí tiene coincidencia local", () => {
    const msg = respond(makeUserMessage("¿Qué es El Volador?"));
    expect(msg.kind === "answer" && msg.coverage).toBe("reference");
  });

  it("mantiene el respaldo local después de recibir el texto del modelo", () => {
    const initial = respond(makeUserMessage("¿Qué es El Volador?"));
    const msg = withModelText(initial, "El Volador es el campus principal de la Sede Medellín.");
    expect(msg.kind === "answer" && msg.coverage).toBe("reference");
    expect(msg.kind === "answer" && msg.paragraphs).toEqual([
      "El Volador es el campus principal de la Sede Medellín.",
    ]);
    expect(msg.kind === "answer" && msg.unverified).toEqual([]);
  });

  it("usa la etiqueta de referencia solo cuando hubo coincidencia local", () => {
    expect(sourcesDisclaimer([], "reference")).toBe(
      "Respuesta generada con IA con apoyo en la Base de referencia Aura. Verifica los datos importantes.",
    );
    expect(sourcesDisclaimer([], "general")).toBe(
      "Respuesta generada con IA sin fuentes: no la uses para decisiones importantes.",
    );
  });
});

describe("trámites académicos", () => {
  it.each([
    ["¿Cómo inscribo asignaturas en SIA para 2027?", "inscripcion-asignaturas"],
    ["¿Cómo adiciono una asignatura?", "adicion-asignaturas"],
    ["¿Cómo cancelo una materia?", "cancelacion-asignaturas"],
    ["¿Cómo solicito la cancelación del semestre?", "cancelacion-semestre"],
    ["¿Cómo pido un certificado de estudios?", "certificados-constancias"],
    ["¿Cómo puedo graduarme?", "grados"],
    ["¿Cómo solicito homologaciones?", "homologaciones"],
    ["¿Cómo solicito un traslado de programa?", "traslados"],
    ["¿Cómo solicito reserva de cupo?", "reserva-cupo"],
    ["¿Dónde hago trámites académicos?", "tramites"],
  ])("%s corresponde a %s y entrega orientación local completa", (query, id) => {
    const entry = findUnalKnowledge(query);
    expect(entry?.id).toBe(id);
    const msg = respond(makeUserMessage(query));
    expect(msg.kind).toBe("answer");
    if (msg.kind !== "answer") throw new Error("Falta orientación de trámite");
    expect(msg.coverage).toBe("reference");
    expect(msg.paragraphs).toEqual([entry?.academic?.start, entry?.academic?.verify, entry?.academic?.caution]);
    expect(msg.suggestions).toEqual([PORTALS.sede, PORTALS.contacto, PORTALS.sia]);
    expect(needsModel(msg)).toBe(false);
  });

  it("limita el contenido a tres partes breves sin fechas ni requisitos confirmados", () => {
    const entries = UNAL_KNOWLEDGE.filter((entry) => entry.academic);
    expect(entries).toHaveLength(10);
    for (const entry of entries) {
      expect(entry.answer.split("\n")).toHaveLength(3);
      expect(entry.answer.length).toBeLessThanOrEqual(450);
      expect(entry.academic?.verify).toMatch(/calendario vigente/);
      expect(entry.academic?.caution).toMatch(/No hay fechas límite ni requisitos específicos confirmados/);
      expect(entry.answer).not.toMatch(/\d|sin acceso a internet/);
    }
  });

  it("no deja que el modelo reemplace la orientación de un trámite con datos inventados", () => {
    const reply = respond(makeUserMessage("¿Cómo solicito homologación?"));
    expect(withModelText(reply, "Debes solicitarla antes del 31 de enero.")).toEqual(reply);
  });

  it("mantiene la revisión humana para decisiones sobre permanencia", () => {
    expect(respond(makeUserMessage("¿Puedo reservar cupo o me van a expulsar?" )).kind).toBe("review");
  });

  it("sigue consultando al modelo en referencias no académicas y preguntas generales", () => {
    expect(needsModel(respond(makeUserMessage("¿Qué es El Volador?")))).toBe(true);
    expect(needsModel(respond(makeUserMessage("Dame consejos para estudiar en parciales")))).toBe(true);
  });

  it("prioriza el trámite específico aunque la consulta mencione calendario o campus", () => {
    expect(findUnalKnowledge("¿Cómo solicito homologación en El Volador según calendario académico del semestre?")?.id).toBe("homologaciones");
    expect(findUnalKnowledge("¿Qué calendario tienen los posgrados?")?.id).toBe("calendario");
  });
});
