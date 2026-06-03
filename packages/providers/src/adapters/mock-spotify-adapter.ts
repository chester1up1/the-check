import type { ProviderAdapter } from "../types";
import { titleCaseFallback } from "../utils/track-formatting";
import { extractPathId, hasHostname } from "../utils/url";

export const mockSpotifyAdapter: ProviderAdapter = {
  provider: "spotify",
  canHandleUrl(url) {
    return hasHostname(url, ["open.spotify.com"]);
  },
  async resolveFromUrl(url) {
    return {
      provider: "spotify",
      providerTrackId: extractPathId(url) ?? "mock-spotify-track",
      url,
      title: "Midnight City",
      artists: ["M83"],
      album: "Hurry Up, We're Dreaming",
      durationMs: 244000,
      isrc: "FR9W11117770",
      releaseYear: 2011
    };
  },
  async searchTrack(input) {
    return [
      {
        provider: "spotify",
        trackId: "mock-spotify-track",
        url: "https://open.spotify.com/track/mock-spotify-track",
        title: titleCaseFallback(input.title),
        artists: input.artists.map(titleCaseFallback),
        album: input.album ? titleCaseFallback(input.album) : undefined,
        durationMs: input.durationMs,
        isrc: input.isrc
      }
    ];
  }
};
