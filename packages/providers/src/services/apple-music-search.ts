import { normalizeText } from "@the-check/matching";
import type { ResolvedTrack } from "@the-check/shared";
import type { ItunesSearchResult } from "../contracts/itunes";
import type { SearchCandidate } from "../types";
import { buildSearchQuery, parseReleaseYear } from "../utils/track-formatting";

export async function searchAppleMusic(source: ResolvedTrack, fetchImpl: typeof fetch): Promise<SearchCandidate | undefined> {
  const requestUrl = new URL("https://itunes.apple.com/search");
  requestUrl.searchParams.set("term", buildSearchQuery(source));
  requestUrl.searchParams.set("media", "music");
  requestUrl.searchParams.set("entity", "song");
  requestUrl.searchParams.set("limit", "5");
  requestUrl.searchParams.set("country", "US");

  try {
    const response = await fetchImpl(requestUrl, {
      headers: {
        Accept: "application/json"
      },
      signal: AbortSignal.timeout(5000)
    });

    if (!response.ok) {
      return undefined;
    }

    const payload = (await response.json()) as ItunesSearchResult;
    const result =
      payload.results?.find(
        (candidate) =>
          candidate.trackName &&
          candidate.artistName &&
          normalizeText(candidate.trackName) === normalizeText(source.title) &&
          normalizeText(candidate.artistName) === normalizeText(source.artists[0])
      ) ?? payload.results?.[0];

    if (!result?.trackId || !result.trackViewUrl || !result.trackName || !result.artistName) {
      return undefined;
    }

    return {
      provider: "apple-music",
      trackId: String(result.trackId),
      url: result.trackViewUrl,
      title: result.trackName,
      artists: [result.artistName],
      album: result.collectionName,
      durationMs: result.trackTimeMillis,
      artworkUrl: result.artworkUrl100?.replace("100x100", "600x600"),
      releaseYear: parseReleaseYear(result.releaseDate),
      linkType: "direct"
    };
  } catch {
    return undefined;
  }
}
