import { BadRequestException } from "@nestjs/common";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MatchService } from "./match.service";

describe("MatchService", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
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
        )
      )
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns ranked live matches for a supported source URL", async () => {
    const response = await new MatchService().matchTrack({
      url: "https://music.youtube.com/watch?v=source-id"
    });

    expect(response.source).toMatchObject({
      provider: "youtube-music",
      providerTrackId: "source-id",
      title: "Midnight City",
      artworkUrl: "https://example.com/midnight-city.jpg"
    });
    expect(response.matches.map((match) => match.provider).sort()).toEqual(["apple-music", "spotify", "youtube-music"]);
    expect(response.matches[0]?.confidence).toBeGreaterThanOrEqual(response.confidenceThreshold);
  });

  it("rejects invalid request bodies", async () => {
    await expect(new MatchService().matchTrack({ url: "not-a-url" })).rejects.toBeInstanceOf(BadRequestException);
  });

  it("rejects unsupported provider URLs", async () => {
    await expect(new MatchService().matchTrack({ url: "https://example.com/song" })).rejects.toBeInstanceOf(BadRequestException);
  });
});
