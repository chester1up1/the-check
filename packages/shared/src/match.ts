import { z } from "zod";
import { providerIdSchema } from "./providers";
import { resolvedTrackSchema } from "./tracks";

export const matchRequestSchema = z.object({
  url: z.string().url()
});

export const matchCandidateSchema = z.object({
  provider: providerIdSchema,
  trackId: z.string(),
  url: z.string().url(),
  title: z.string(),
  artists: z.array(z.string()).min(1),
  album: z.string().optional(),
  durationMs: z.number().int().positive().optional(),
  isrc: z.string().optional(),
  artworkUrl: z.string().url().optional(),
  releaseYear: z.number().int().optional(),
  linkType: z.enum(["direct", "search"]).optional(),
  confidence: z.number().min(0).max(1)
});

export const matchResponseSchema = z.object({
  source: resolvedTrackSchema,
  matches: z.array(matchCandidateSchema),
  confidenceThreshold: z.number().min(0).max(1)
});

export type MatchRequest = z.infer<typeof matchRequestSchema>;
export type MatchCandidate = z.infer<typeof matchCandidateSchema>;
export type MatchResponse = z.infer<typeof matchResponseSchema>;
