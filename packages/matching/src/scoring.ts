import { DURATION_TOLERANCE_MS, EXACT_ISRC_CONFIDENCE, MAX_CONFIDENCE_WITHOUT_ISRC } from "./constants";
import type { NormalizedTrack } from "./types";

export function scoreCandidate(source: NormalizedTrack, candidate: NormalizedTrack): number {
  if (source.isrc && candidate.isrc && source.isrc === candidate.isrc) {
    return EXACT_ISRC_CONFIDENCE;
  }

  const titleScore = source.title === candidate.title ? 0.5 : 0;
  const artistScore = source.artists[0] && source.artists[0] === candidate.artists[0] ? 0.3 : 0;
  const albumScore = source.album && candidate.album && source.album === candidate.album ? 0.1 : 0;
  const durationScore =
    source.durationMs && candidate.durationMs && Math.abs(source.durationMs - candidate.durationMs) <= DURATION_TOLERANCE_MS
      ? 0.1
      : 0;

  return Number(Math.min(titleScore + artistScore + albumScore + durationScore, MAX_CONFIDENCE_WITHOUT_ISRC).toFixed(2));
}
