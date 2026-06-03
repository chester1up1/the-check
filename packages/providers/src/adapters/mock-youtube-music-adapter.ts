import type { ProviderAdapter } from "../types";
import { extractQueryParam, hasHostname } from "../utils/url";

export const mockYoutubeMusicAdapter: ProviderAdapter = {
  provider: "youtube-music",
  canHandleUrl(url) {
    return hasHostname(url, ["music.youtube.com", "youtu.be", "youtube.com"]);
  },
  async resolveFromUrl(url) {
    return {
      provider: "youtube-music",
      providerTrackId: extractQueryParam(url, "v") ?? "mock-youtube-track",
      url,
      title: "Midnight City",
      artists: ["M83"],
      album: "Hurry Up, We're Dreaming",
      durationMs: 244000,
      isrc: "FR9W11117770",
      releaseYear: 2011
    };
  },
  async searchTrack() {
    return [];
  }
};
