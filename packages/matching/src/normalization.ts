import type { ResolvedTrack } from "@the-check/shared";
import type { NormalizedTrack } from "./types";

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[\[(]\s*(official\s+)?(music\s+)?(audio|video|lyrics?|lyric video)\s*[\])]/g, "")
    .replace(/\b(feat\.?|ft\.?|featuring)\b/g, "feat")
    .replace(/[.,:;'"!?]/g, " ")
    .replace(/[-вЂђвЂ’вЂ“вЂ”вЂ•]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizeTrack(
  track: Pick<ResolvedTrack, "title" | "artists" | "album" | "durationMs" | "isrc">
): NormalizedTrack {
  return {
    title: normalizeText(track.title),
    artists: track.artists.map(normalizeText),
    album: track.album ? normalizeText(track.album) : undefined,
    durationMs: track.durationMs,
    isrc: track.isrc?.trim().toUpperCase()
  };
}
