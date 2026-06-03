import type { MatchCandidate, ResolvedTrack } from "@the-check/shared";
import { normalizeTrack } from "./normalization";
import { scoreCandidate } from "./scoring";

export function rankCandidates(source: ResolvedTrack, candidates: MatchCandidate[]): MatchCandidate[] {
  const normalizedSource = normalizeTrack(source);

  return [...candidates]
    .map((candidate) => ({
      ...candidate,
      confidence: scoreCandidate(
        normalizedSource,
        normalizeTrack({
          title: candidate.title,
          artists: candidate.artists,
          album: candidate.album,
          durationMs: candidate.durationMs,
          isrc: candidate.isrc
        })
      )
    }))
    .sort((left, right) => right.confidence - left.confidence);
}
