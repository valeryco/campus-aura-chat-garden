import { describe, expect, it } from "vitest";
import { sourcesDisclaimer } from "./disclaimers";
import { makeUserMessage, respond, withModelText } from "./engine";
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
