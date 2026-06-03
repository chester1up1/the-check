import type { ProviderAdapter } from "../types";
import { mockAppleMusicAdapter } from "./mock-apple-music-adapter";
import { mockSpotifyAdapter } from "./mock-spotify-adapter";
import { mockYoutubeMusicAdapter } from "./mock-youtube-music-adapter";

export { mockAppleMusicAdapter, mockSpotifyAdapter, mockYoutubeMusicAdapter };

export const defaultProviderAdapters = [
  mockYoutubeMusicAdapter,
  mockSpotifyAdapter,
  mockAppleMusicAdapter
] satisfies ProviderAdapter[];

export const mockProviderAdapters = defaultProviderAdapters;
