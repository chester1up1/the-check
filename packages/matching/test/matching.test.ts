import { describe, expect, it } from "vitest";
import { normalizeText, normalizeTrack, rankCandidates, scoreCandidate } from "../src/index";

describe("normalizeText", () => {
  it("removes common noise tokens and extra whitespace", () => {
    expect(normalizeText("  Song Title (Official Audio)  ")).toBe("song title");
    expect(normalizeText("Song Title [Official Video]")).toBe("song title");
    expect(normalizeText("Song Title (Official Lyric Video)")).toBe("song title");
  });

  it("normalizes featuring variants", () => {
    expect(normalizeText("Artist ft. Guest")).toBe("artist feat guest");
    expect(normalizeText("Artist feat. Guest")).toBe("artist feat guest");
    expect(normalizeText("Artist featuring Guest")).toBe("artist feat guest");
  });

  it("standardizes punctuation and separators", () => {
    expect(normalizeText("Song: Title - Radio Edit")).toBe("song title radio edit");
  });
});

describe("normalizeTrack", () => {
  it("normalizes core metadata while preserving optional matching signals", () => {
    expect(
      normalizeTrack({
        title: "  Song Title (Official Video)",
        artists: ["Artist ft. Guest"],
        album: "Album: Deluxe",
        durationMs: 180000,
        isrc: " usrc17607839 "
      })
    ).toEqual({
      title: "song title",
      artists: ["artist feat guest"],
      album: "album deluxe",
      durationMs: 180000,
      isrc: "USRC17607839"
    });
  });
});

describe("scoreCandidate", () => {
  it("prioritizes exact ISRC matches", () => {
    expect(
      scoreCandidate(
        {
          title: "song",
          artists: ["artist"],
          isrc: "USRC17607839"
        },
        {
          title: "different song",
          artists: ["different artist"],
          isrc: "USRC17607839"
        }
      )
    ).toBe(0.99);
  });

  it("gives high confidence to exact title, artist, album, and close duration matches", () => {
    expect(
      scoreCandidate(
        {
          title: "song",
          artists: ["artist"],
          album: "album",
          durationMs: 180000
        },
        {
          title: "song",
          artists: ["artist"],
          album: "album",
          durationMs: 181500
        }
      )
    ).toBe(0.98);
  });

  it("does not award duration confidence outside the tolerance window", () => {
    expect(
      scoreCandidate(
        {
          title: "song",
          artists: ["artist"],
          durationMs: 180000
        },
        {
          title: "song",
          artists: ["artist"],
          durationMs: 185000
        }
      )
    ).toBe(0.8);
  });

  it("keeps remix, live, cover, and sped-up variants below confident match range", () => {
    const source = {
      title: "song",
      artists: ["artist"],
      durationMs: 180000
    };

    expect(scoreCandidate(source, { title: "song remix", artists: ["artist"], durationMs: 180000 })).toBeLessThan(0.72);
    expect(scoreCandidate(source, { title: "song live", artists: ["artist"], durationMs: 180000 })).toBeLessThan(0.72);
    expect(scoreCandidate(source, { title: "song cover", artists: ["artist"], durationMs: 180000 })).toBeLessThan(0.72);
    expect(scoreCandidate(source, { title: "song sped up", artists: ["artist"], durationMs: 180000 })).toBeLessThan(0.72);
  });
});

describe("rankCandidates", () => {
  it("sorts candidates by computed confidence", () => {
    const ranked = rankCandidates(
      {
        provider: "youtube-music",
        providerTrackId: "source",
        url: "https://music.youtube.com/watch?v=source",
        title: "Song",
        artists: ["Artist"],
        durationMs: 180000
      },
      [
        {
          provider: "spotify",
          trackId: "variant",
          url: "https://open.spotify.com/track/variant",
          title: "Song - Live",
          artists: ["Artist"],
          durationMs: 180000,
          confidence: 0
        },
        {
          provider: "apple-music",
          trackId: "best",
          url: "https://music.apple.com/us/song/best",
          title: "Song",
          artists: ["Artist"],
          durationMs: 180500,
          confidence: 0
        }
      ]
    );

    expect(ranked.map((candidate) => candidate.trackId)).toEqual(["best", "variant"]);
    expect(ranked[0]?.confidence).toBeGreaterThan(ranked[1]?.confidence ?? 0);
  });
});
