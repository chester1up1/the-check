import type { ProviderId, ResolvedTrack } from "@the-check/shared";
import type { SearchCandidate } from "../types";
import { buildSearchQuery } from "../utils/track-formatting";

export function addSearchFallback(candidates: SearchCandidate[], source: ResolvedTrack, provider: ProviderId, url: string): void {
  if (candidates.some((candidate) => candidate.provider === provider)) {
    return;
  }

  candidates.push({
    provider,
    trackId: `search-${provider}`,
    url,
    title: source.title,
    artists: source.artists,
    album: source.album,
    durationMs: source.durationMs,
    isrc: source.isrc,
    artworkUrl: source.artworkUrl,
    linkType: "search"
  });
}

export function addDefaultSearchFallbacks(candidates: SearchCandidate[], source: ResolvedTrack): void {
  addSearchFallback(
    candidates,
    source,
    "apple-music",
    `https://music.apple.com/us/search?term=${encodeURIComponent(buildSearchQuery(source))}`
  );
  addSearchFallback(candidates, source, "spotify", `https://open.spotify.com/search/${encodeURIComponent(buildSearchQuery(source))}`);
  addSearchFallback(
    candidates,
    source,
    "youtube-music",
    `https://music.youtube.com/search?q=${encodeURIComponent(buildSearchQuery(source))}`
  );
}
