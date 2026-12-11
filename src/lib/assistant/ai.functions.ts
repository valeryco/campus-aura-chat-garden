import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { askModel, listFreeModels } from "./ai.server";

export const askAura = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ query: z.string().min(1).max(4000), model: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }) => askModel(data.query, data.model));

export const getFreeModels = createServerFn({ method: "GET" }).handler(async () => {
  try {
    return { models: await listFreeModels() };
  } catch (e) {
    console.error("OpenRouter models error", (e as { statusCode?: number })?.statusCode);
    return { models: [], error: "connection" as const };
  }
});
