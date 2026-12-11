import { describe, expect, it } from "vitest";
import { isFreeTextModel, pickFreeModels, DEFAULT_MODEL } from "./free-models";

const m = (id: string, prompt = "0", completion = "0", input = ["text"], output = ["text"]) => ({
  id, name: id, pricing: { prompt, completion }, architecture: { inputModalities: input, outputModalities: output },
});

describe("modelos gratuitos", () => {
  it("acepta solo :free con entrada y salida a cero", () => {
    expect(isFreeTextModel(m("a/b:free"))).toBe(true);
    expect(isFreeTextModel(m("a/b"))).toBe(false);
    expect(isFreeTextModel(m("a/b:free", "0.000001"))).toBe(false);
    expect(isFreeTextModel(m("a/b:free", "0", "0.000001"))).toBe(false);
  });
  it("exige texto de entrada y salida", () => {
    expect(isFreeTextModel(m("a/b:free", "0", "0", ["image"]))).toBe(false);
    expect(isFreeTextModel(m("a/b:free", "0", "0", ["text"], ["image"]))).toBe(false);
  });
  it("pone Gemma 4 31B primero", () => {
    expect(pickFreeModels([m("z/a:free"), m(DEFAULT_MODEL)])[0]!.id).toBe(DEFAULT_MODEL);
  });
});
