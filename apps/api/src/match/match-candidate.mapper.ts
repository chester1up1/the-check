import type { SearchCandidate } from "@the-check/providers";
import type { MatchCandidate } from "@the-check/shared";

export function toMatchCandidate(candidate: SearchCandidate): MatchCandidate {
  return {
    ...candidate,
    confidence: 0
  };
}
