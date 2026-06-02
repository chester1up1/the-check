import { normalizeTrack } from "@the-check/matching";
import { describe, expect, it } from "vitest";
import {
  UnsupportedProviderUrlError,
  detectProviderAdapter,
  mockAppleMusicAdapter,
  mockProviderAdapters,
  mockSpotifyAdapter,
  mockYoutubeMusicAdapter,
  resolveOdesliLinks
} from "../src/index";

describe("detectProviderAdapter", () => {
  it("detects supported provider URLs", () => {
    expect(detectProviderAdapter("https://music.youtube.com/watch?v=source", mockProviderAdapters).provider).toBe("youtube-music");
    expect(detectProviderAdapter("https://open.spotify.com/track/track-id", mockProviderAdapters).provider).toBe("spotify");
    expect(detectProviderAdapter("https://music.apple.com/us/song/name/123", mockProviderAdapters).provider).toBe("apple-music");
  });

  it("throws a typed error for unsupported URLs", () => {
    expect(() => detectProviderAdapter("https://example.com/song", mockProviderAdapters)).toThrow(UnsupportedProviderUrlError);
  });
});

describe("resolveOdesliLinks", () => {
  it("maps live resolver metadata and the three target platforms into domain DTOs", async () => {
    const fetchImpl = async () =>
      new Response(
        JSON.stringify({
          entityUniqueId: "YOUTUBE_VIDEO::source-id",
          entitiesByUniqueId: {
            "YOUTUBE_VIDEO::source-id": {
              id: "source-id",
              title: "Midnight City",
              artistName: "M83",
              albumName: "Hurry Up, We're Dreaming",
              thumbnailUrl: "https://example.com/midnight-city.jpg"
            },
            "SPOTIFY_SONG::spotify-id": {
              id: "spotify-id",
              title: "Midnight City",
              artistName: "M83"
            },
            "ITUNES_SONG::apple-id": {
              id: "apple-id",
              title: "Midnight City",
              artistName: "M83"
            }
          },
          linksByPlatform: {
            youtubeMusic: {
              url: "https://music.youtube.com/watch?v=source-id",
              entityUniqueId: "YOUTUBE_VIDEO::source-id"
            },
            spotify: {
              url: "https://open.spotify.com/track/spotify-id",
              entityUniqueId: "SPOTIFY_SONG::spotify-id"
            },
            appleMusic: {
              url: "https://music.apple.com/us/song/apple-id",
              entityUniqueId: "ITUNES_SONG::apple-id"
            }
          }
        }),
        {
          status: 200
        }
      );

    await expect(resolveOdesliLinks("https://music.youtube.com/watch?v=source-id", fetchImpl)).resolves.toMatchObject({
      source: {
        title: "Midnight City",
        artists: ["M83"],
        artworkUrl: "https://example.com/midnight-city.jpg"
      },
      candidates: [
        { provider: "apple-music" },
        { provider: "spotify" },
        { provider: "youtube-music" }
      ]
    });
  });

  it("fills missing platform links with Apple Music lookup and provider search URLs", async () => {
    const fetchImpl = async (input: URL | RequestInfo) => {
      const url = String(input);

      if (url.startsWith("https://itunes.apple.com/search")) {
        return new Response(
          JSON.stringify({
            results: [
              {
                trackId: 123,
                trackName: "Midnight City",
                artistName: "M83",
                trackViewUrl: "https://music.apple.com/us/song/midnight-city/123"
              }
            ]
          }),
          { status: 200 }
        );
      }

      return new Response(
        JSON.stringify({
          entityUniqueId: "YOUTUBE_VIDEO::source-id",
          entitiesByUniqueId: {
            "YOUTUBE_VIDEO::source-id": {
              id: "source-id",
              title: "Midnight City",
              artistName: "M83"
            }
          },
          linksByPlatform: {
            youtubeMusic: {
              url: "https://music.youtube.com/watch?v=source-id",
              entityUniqueId: "YOUTUBE_VIDEO::source-id"
            }
          }
        }),
        { status: 200 }
      );
    };

    const result = await resolveOdesliLinks("https://music.youtube.com/watch?v=source-id", fetchImpl);

    expect(result.candidates).toEqual([
      expect.objectContaining({ provider: "youtube-music", linkType: "direct" }),
      expect.objectContaining({ provider: "apple-music", linkType: "direct" }),
      expect.objectContaining({ provider: "spotify", linkType: "search" })
    ]);
  });

  it("returns an Apple Music search URL when the iTunes lookup has no result", async () => {
    const fetchImpl = async (input: URL | RequestInfo) => {
      const url = String(input);

      if (url.startsWith("https://itunes.apple.com/search")) {
        return new Response(JSON.stringify({ results: [] }), { status: 200 });
      }

      return new Response(
        JSON.stringify({
          entityUniqueId: "YOUTUBE_VIDEO::source-id",
          entitiesByUniqueId: {
            "YOUTUBE_VIDEO::source-id": {
              id: "source-id",
              title: "Rare Song",
              artistName: "Rare Artist"
            }
          },
          linksByPlatform: {
            youtubeMusic: {
              url: "https://music.youtube.com/watch?v=source-id",
              entityUniqueId: "YOUTUBE_VIDEO::source-id"
            }
          }
        }),
        { status: 200 }
      );
    };

    const result = await resolveOdesliLinks("https://music.youtube.com/watch?v=source-id", fetchImpl);

    expect(result.candidates).toContainEqual(
      expect.objectContaining({
        provider: "apple-music",
        linkType: "search",
        url: "https://music.apple.com/us/search?term=Rare%20Song%20Rare%20Artist"
      })
    );
  });
});

describe("mock provider adapters", () => {
  it("resolves canonical metadata from the mock source adapter", async () => {
    await expect(mockYoutubeMusicAdapter.resolveFromUrl("https://music.youtube.com/watch?v=source-id")).resolves.toMatchObject({
      provider: "youtube-music",
      providerTrackId: "source-id",
      title: "Midnight City",
      artists: ["M83"],
      isrc: "FR9W11117770"
    });
  });

  it("returns deterministic candidate shapes for target provider searches", async () => {
    const source = await mockYoutubeMusicAdapter.resolveFromUrl("https://music.youtube.com/watch?v=source-id");
    const normalizedSource = normalizeTrack(source);

    await expect(mockSpotifyAdapter.searchTrack(normalizedSource)).resolves.toEqual([
      expect.objectContaining({
        provider: "spotify",
        trackId: "mock-spotify-track",
        isrc: "FR9W11117770"
      })
    ]);

    await expect(mockAppleMusicAdapter.searchTrack(normalizedSource)).resolves.toEqual([
      expect.objectContaining({
        provider: "apple-music",
        trackId: "mock-apple-music-track",
        isrc: "FR9W11117770"
      })
    ]);
  });
});
