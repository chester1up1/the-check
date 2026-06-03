import type { NormalizedTrack } from "@the-check/matching";
import type { ProviderId, ResolvedTrack } from "@the-check/shared";

export type SearchCandidate = {
  provider: ProviderId;
  trackId: string;
  url: string;
  title: string;
  artists: string[];
  album?: string;
  durationMs?: number;
  isrc?: string;
  artworkUrl?: string;
  releaseYear?: number;
  linkType?: "direct" | "search";
};

export interface ProviderAdapter {
  provider: ProviderId;
  canHandleUrl(url: string): boolean;
  resolveFromUrl(url: string): Promise<ResolvedTrack>;
  searchTrack(input: NormalizedTrack): Promise<SearchCandidate[]>;
}

export type UniversalLinkResult = {
  source: ResolvedTrack;
  candidates: SearchCandidate[];
};
