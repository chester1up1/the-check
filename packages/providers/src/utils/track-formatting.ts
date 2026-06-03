import type { ResolvedTrack } from "@the-check/shared";

export function buildSearchQuery(source: ResolvedTrack): string {
  return `${source.title} ${source.artists.join(" ")}`;
}

export function parseReleaseYear(releaseDate: string | undefined): number | undefined {
  const year = releaseDate ? new Date(releaseDate).getUTCFullYear() : Number.NaN;

  return Number.isInteger(year) ? year : undefined;
}

export function titleCaseFallback(value: string): string {
  return value.replace(/\b\w/g, (character) => character.toUpperCase());
}
