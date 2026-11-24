import { describe, expect, it } from "vitest";
import { anonymize } from "./anonymize";
import { classifyReview } from "./classify";
import { sourcesDisclaimer } from "./disclaimers";
import { makeUserMessage, respond } from "./engine";

describe("anonimización", () => {
  it("reemplaza nombre, documento, correo y teléfono por etiquetas", () => {
    const r = anonymize(
      "Hola, me llamo Laura Gómez, mi cédula es 1.023.456.789, mi correo es laura.gomez@mail.com y mi teléfono 300 123 4567",
    );
    expect(r.redacted).toBe(
      "Hola, me llamo [NOMBRE], mi cédula es [DOCUMENTO], mi correo es [CORREO] y mi teléfono [TELÉFONO]",
    );
    expect(r.matches.map((m) => m.type).sort()).toEqual(["CORREO", "DOCUMENTO", "NOMBRE", "TELÉFONO"]);
  });

  it("no marca 'soy estudiante' como nombre", () => {
    expect(anonymize("soy estudiante de ingeniería").matches).toHaveLength(0);
  });
});

describe("revisión humana", () => {
  it.each([
    ["Tengo síntomas de ansiedad, ¿qué medicamento tomo?", "salud"],
    ["¿Me pueden subir la nota del parcial?", "calificaciones"],
    ["¿Me van a sacar de la universidad por bajo rendimiento?", "permanencia"],
    ["¿Me dan una beca este semestre?", "financiero"],
    ["¿Debo sancionar a un compañero del grupo?", "decision_persona"],
  ])("%s → %s", (q, cat) => {
    expect(classifyReview(q)).toBe(cat);
  });

  it("deja pasar consultas generales", () => {
    expect(classifyReview("¿Cuándo son las inscripciones?")).toBeNull();
    expect(classifyReview("¿Cuál es el horario del préstamo de libros?")).toBeNull();
  });

  it("no genera respuesta de IA para consultas sensibles", () => {
    const msg = respond(makeUserMessage("Quiero que revisen mi calificación final"));
    expect(msg.kind).toBe("review");
  });
});

describe("avisos de confiabilidad", () => {
  it("con fuentes", () => {
    expect(sourcesDisclaimer([{ file: "a.pdf" }, { file: "b.pdf" }])).toBe(
      "Respuesta generada con IA a partir de 2 fuentes: a.pdf, b.pdf. Verifica los datos importantes.",
    );
  });
  it("sin fuentes", () => {
    expect(sourcesDisclaimer([])).toBe(
      "Respuesta generada con IA sin fuentes: no la uses para decisiones importantes.",
    );
  });
});
