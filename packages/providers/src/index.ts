import type { ProviderId, ResolvedTrack } from "@the-check/shared";
import { normalizeText, type NormalizedTrack } from "@the-check/matching";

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

export class UnsupportedProviderUrlError extends Error {
  constructor(url: string) {
    super(`No provider adapter can handle URL: ${url}`);
    this.name = "UnsupportedProviderUrlError";
  }
}

export class UniversalLinkResolverError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UniversalLinkResolverError";
  }
}

export type UniversalLinkResult = {
  source: ResolvedTrack;
  candidates: SearchCandidate[];
};

type OdesliEntity = {
  id?: string;
  title?: string;
  artistName?: string;
  albumName?: string;
  durationMs?: number;
  isrc?: string;
  thumbnailUrl?: string;
};

type OdesliLink = {
  url?: string;
  entityUniqueId?: string;
};

type OdesliResponse = {
  entityUniqueId?: string;
  entitiesByUniqueId?: Record<string, OdesliEntity>;
  linksByPlatform?: Record<string, OdesliLink>;
};

type ItunesSearchResult = {
  results?: Array<{
    trackId?: number;
    trackName?: string;
    artistName?: string;
    collectionName?: string;
    trackTimeMillis?: number;
    trackViewUrl?: string;
    artworkUrl100?: string;
    releaseDate?: string;
  }>;
};

const odesliApiUrl = "https://api.song.link/v1-alpha.1/links";

const odesliPlatforms = [
  ["appleMusic", "apple-music"],
  ["spotify", "spotify"],
  ["youtubeMusic", "youtube-music"]
] as const satisfies ReadonlyArray<readonly [string, ProviderId]>;

export function detectProviderAdapter(url: string, adapters: ProviderAdapter[]): ProviderAdapter {
  const adapter = adapters.find((candidate) => candidate.canHandleUrl(url));

  if (!adapter) {
    throw new UnsupportedProviderUrlError(url);
  }

  return adapter;
}

export async function resolveOdesliLinks(url: string, fetchImpl: typeof fetch = fetch): Promise<UniversalLinkResult> {
  const sourceAdapter = detectProviderAdapter(url, mockProviderAdapters);
  const requestUrl = new URL(odesliApiUrl);
  requestUrl.searchParams.set("url", url);
  requestUrl.searchParams.set("userCountry", "US");

  let response: Response;

  try {
    response = await fetchImpl(requestUrl, {
      headers: {
        Accept: "application/json"
      },
      signal: AbortSignal.timeout(8000)
    });
  } catch {
    throw new UniversalLinkResolverError("The music link resolver is temporarily unavailable.");
  }

  if (!response.ok) {
    throw new UniversalLinkResolverError(`The music link resolver rejected this URL (${response.status}).`);
  }

  const payload = (await response.json().catch(() => null)) as OdesliResponse | null;
  const sourceEntity = payload?.entityUniqueId ? payload.entitiesByUniqueId?.[payload.entityUniqueId] : undefined;

  if (!payload || !sourceEntity?.id || !sourceEntity.title || !sourceEntity.artistName) {
    throw new UniversalLinkResolverError("The music link resolver returned incomplete track metadata.");
  }

  const source: ResolvedTrack = {
    provider: sourceAdapter.provider,
    providerTrackId: sourceEntity.id,
    url,
    title: sourceEntity.title,
    artists: [sourceEntity.artistName],
    album: sourceEntity.albumName,
    durationMs: sourceEntity.durationMs,
    isrc: sourceEntity.isrc,
    artworkUrl: sourceEntity.thumbnailUrl
  };

  const candidates: SearchCandidate[] = odesliPlatforms.flatMap(([odesliPlatform, provider]) => {
    const link = payload.linksByPlatform?.[odesliPlatform];

    if (!link?.url) {
      return [];
    }

    const entity = link.entityUniqueId ? payload.entitiesByUniqueId?.[link.entityUniqueId] : undefined;

    return [
      {
        provider,
        trackId: entity?.id ?? extractTrackId(link.url),
        url: link.url,
        title: entity?.title ?? source.title,
        artists: [entity?.artistName ?? source.artists[0]],
        album: entity?.albumName ?? source.album,
        durationMs: entity?.durationMs ?? source.durationMs,
        isrc: entity?.isrc ?? source.isrc,
        artworkUrl: entity?.thumbnailUrl ?? source.artworkUrl,
        linkType: "direct" as const
      }
    ];
  });

  if (!candidates.some((candidate) => candidate.provider === "apple-music")) {
    const appleMusicCandidate = await searchAppleMusic(source, fetchImpl);

    if (appleMusicCandidate) {
      candidates.push(appleMusicCandidate);
      source.album ??= appleMusicCandidate.album;
      source.durationMs ??= appleMusicCandidate.durationMs;
      source.artworkUrl ??= appleMusicCandidate.artworkUrl;
      source.releaseYear ??= appleMusicCandidate.releaseYear;
    }
  }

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

  return {
    source,
    candidates
  };
}

async function searchAppleMusic(source: ResolvedTrack, fetchImpl: typeof fetch): Promise<SearchCandidate | undefined> {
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

function addSearchFallback(
  candidates: SearchCandidate[],
  source: ResolvedTrack,
  provider: ProviderId,
  url: string
): void {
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

function buildSearchQuery(source: ResolvedTrack): string {
  return `${source.title} ${source.artists.join(" ")}`;
}

function parseReleaseYear(releaseDate: string | undefined): number | undefined {
  const year = releaseDate ? new Date(releaseDate).getUTCFullYear() : Number.NaN;

  return Number.isInteger(year) ? year : undefined;
}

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

export const mockProviderAdapters = [mockYoutubeMusicAdapter, mockSpotifyAdapter, mockAppleMusicAdapter] satisfies ProviderAdapter[];

function hasHostname(url: string, hostnames: string[]): boolean {
  try {
    const { hostname } = new URL(url);
    return hostnames.some((allowedHostname) => hostname === allowedHostname || hostname.endsWith(`.${allowedHostname}`));
  } catch {
    return false;
  }
}

function extractQueryParam(url: string, param: string): string | undefined {
  try {
    return new URL(url).searchParams.get(param) ?? undefined;
  } catch {
    return undefined;
  }
}

function extractPathId(url: string): string | undefined {
  try {
    return new URL(url).pathname.split("/").filter(Boolean).at(-1);
  } catch {
    return undefined;
  }
}

function extractTrackId(url: string): string {
  return extractQueryParam(url, "v") ?? extractPathId(url) ?? url;
}

function titleCaseFallback(value: string): string {
  return value.replace(/\b\w/g, (character) => character.toUpperCase());
}
