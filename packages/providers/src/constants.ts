import type { ProviderId } from "@the-check/shared";

export const ODESLI_API_URL = "https://api.song.link/v1-alpha.1/links";

export const ODESLI_PLATFORMS = [
  ["appleMusic", "apple-music"],
  ["spotify", "spotify"],
  ["youtubeMusic", "youtube-music"]
] as const satisfies ReadonlyArray<readonly [string, ProviderId]>;
