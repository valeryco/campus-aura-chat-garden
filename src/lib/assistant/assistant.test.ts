import { describe, expect, it } from "vitest";
import { anonymize } from "./anonymize";
import { classifyReview } from "./classify";
import { sourcesDisclaimer } from "./disclaimers";
import { makeUserMessage, respond } from "./engine";
import { KNOWLEDGE } from "./knowledge";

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

describe("fuentes institucionales", () => {
  it("toda fuente citada es un sitio oficial de la Universidad Nacional", () => {
    for (const k of KNOWLEDGE) {
      for (const s of k.sources) expect(new URL(s.url).hostname).toMatch(/(^|\.)unal\.edu\.co$/);
    }
  });

  it("cada cita [n] corresponde a una fuente existente", () => {
    for (const k of KNOWLEDGE) {
      const text = [...k.answer, ...(k.notices ?? []).map((n) => n.text)].join(" ");
      for (const m of text.matchAll(/\[(\d+)\]/g)) {
        expect(Number(m[1])).toBeLessThanOrEqual(k.sources.length);
      }
    }
  });

  it("sin información oficial suficiente no inventa respuesta", () => {
    const msg = respond(makeUserMessage("¿Cuál es el menú del restaurante universitario hoy?"));
    expect(msg.kind === "answer" && msg.coverage).toBe("insufficient");
    expect(msg.kind === "answer" && msg.sources).toEqual([]);
  });

  it("señala la diferencia entre calendarios y prioriza el de la Sede", () => {
    const msg = respond(makeUserMessage("¿Cuándo terminan las clases este semestre 2026-2?"));
    expect(msg.kind === "answer" && msg.notices.some((n) => n.type === "discrepancia")).toBe(true);
  });

  it("la orientación sin fuentes queda marcada como no verificada", () => {
    const msg = respond(makeUserMessage("Dame consejos para estudiar en parciales"));
    expect(msg.kind === "answer" && msg.coverage).toBe("general");
    expect(msg.kind === "answer" && msg.paragraphs).toEqual([]);
  });
});
