import { z } from "zod";

export const providerIdSchema = z.enum(["youtube-music", "spotify", "apple-music", "deezer"]);

export type ProviderId = z.infer<typeof providerIdSchema>;
