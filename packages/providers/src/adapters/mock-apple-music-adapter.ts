import type { ProviderAdapter } from "../types";
import { titleCaseFallback } from "../utils/track-formatting";
import { extractPathId, hasHostname } from "../utils/url";

export const mockAppleMusicAdapter: ProviderAdapter = {
  provider: "apple-music",
  canHandleUrl(url) {
    return hasHostname(url, ["music.apple.com"]);
  },
  async resolveFromUrl(url) {
    return {
      provider: "apple-music",
      providerTrackId: extractPathId(url) ?? "mock-apple-music-track",
      url,
      title: "Midnight City",
      artists: ["M83"],
      album: "Hurry Up, We're Dreaming",
      durationMs: 244500,
      isrc: "FR9W11117770",
      releaseYear: 2011
    };
  },
  async searchTrack(input) {
    return [
      {
        provider: "apple-music",
        trackId: "mock-apple-music-track",
        url: "https://music.apple.com/us/song/mock-apple-music-track",
        title: titleCaseFallback(input.title),
        artists: input.artists.map(titleCaseFallback),
        album: input.album ? titleCaseFallback(input.album) : undefined,
        durationMs: input.durationMs ? input.durationMs + 500 : undefined,
        isrc: input.isrc
      }
    ];
  }
};
