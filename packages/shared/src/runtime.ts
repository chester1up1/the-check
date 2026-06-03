import { z } from "zod";

export const apiRuntimeSchema = z.object({
  ok: z.boolean(),
  service: z.literal("api"),
  timestamp: z.string()
});
