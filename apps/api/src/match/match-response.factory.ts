import type { SearchCandidate } from "@the-check/providers";
import { rankCandidates } from "@the-check/matching";
import { matchResponseSchema, type MatchResponse, type ResolvedTrack } from "@the-check/shared";
import { ZodError } from "zod";
import { CONFIDENCE_THRESHOLD } from "./match.constants";
import { toMatchCandidate } from "./match-candidate.mapper";

export class InvalidMatchResponseError extends Error {
  constructor(public readonly causeError: ZodError) {
    super("Match response failed validation");
    this.name = "InvalidMatchResponseError";
  }
}

export function createMatchResponse(source: ResolvedTrack, candidates: SearchCandidate[]): MatchResponse {
  try {
    return matchResponseSchema.parse({
      source,
      matches: rankCandidates(source, candidates.map(toMatchCandidate)),
      confidenceThreshold: CONFIDENCE_THRESHOLD
    });
  } catch (error) {
    if (error instanceof ZodError) {
      throw new InvalidMatchResponseError(error);
    }

    throw error;
  }
}
