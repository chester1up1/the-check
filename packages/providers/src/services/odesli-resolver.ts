import type { ResolvedTrack } from "@the-check/shared";
import { defaultProviderAdapters } from "../adapters";
import { ODESLI_API_URL, ODESLI_PLATFORMS } from "../constants";
import type { OdesliResponse } from "../contracts/odesli";
import { UniversalLinkResolverError } from "../errors";
import type { ProviderAdapter, SearchCandidate, UniversalLinkResult } from "../types";
import { extractTrackId } from "../utils/url";
import { searchAppleMusic } from "./apple-music-search";
import { detectProviderAdapter } from "./provider-detection";
import { addDefaultSearchFallbacks } from "./search-fallbacks";

export async function resolveOdesliLinks(
  url: string,
  fetchImpl: typeof fetch = fetch,
  adapters: ProviderAdapter[] = defaultProviderAdapters
): Promise<UniversalLinkResult> {
  const sourceAdapter = detectProviderAdapter(url, adapters);
  const requestUrl = new URL(ODESLI_API_URL);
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

  const candidates: SearchCandidate[] = ODESLI_PLATFORMS.flatMap(([odesliPlatform, provider]) => {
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

  addDefaultSearchFallbacks(candidates, source);

  return {
    source,
    candidates
  };
}
