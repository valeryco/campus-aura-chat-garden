import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { askModel } from "./ai.server";

export const askAura = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ query: z.string().min(1).max(4000) }).parse(d))
  .handler(async ({ data }) => askModel(data.query));
