import { z } from "zod";
import { providerIdSchema } from "./providers";

export const resolvedTrackSchema = z.object({
  provider: providerIdSchema,
  providerTrackId: z.string(),
  url: z.string().url(),
  title: z.string(),
  artists: z.array(z.string()).min(1),
  album: z.string().optional(),
  durationMs: z.number().int().positive().optional(),
  isrc: z.string().optional(),
  releaseYear: z.number().int().optional(),
  artworkUrl: z.string().url().optional()
});

export type ResolvedTrack = z.infer<typeof resolvedTrackSchema>;
