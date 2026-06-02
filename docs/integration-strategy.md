# Integration Strategy

## Target providers for first iteration

- YouTube Music
- Spotify
- Apple Music

## Live Songlink/Odesli resolver

The API uses Songlink/Odesli server-side for the first real paste-to-result slice.

- Input URL format: public track URLs from YouTube Music, Spotify, and Apple Music.
- Lookup method: `GET https://api.song.link/v1-alpha.1/links?url={encodedTrackUrl}&userCountry=US`.
- Returned data: canonical title, artist, artwork when available, and direct links for platforms found by Odesli.
- Rate limits: unauthenticated requests are suitable for discovery and local development; production usage should add an Odesli API key and cache responses.
- Auth needs: no key is required for the current development slice.
- Failure modes: upstream timeout, upstream rejection, malformed upstream response, missing artwork, or a valid track that is available on only some target platforms.

The API must return only links confirmed by the resolver. The web UI renders explicit unavailable states for target platforms that Odesli does not return.

The discovery slice uses the US storefront explicitly for deterministic results. A later iteration can select the storefront from the user's locale.

When Odesli omits a target platform, the server applies provider-specific fallbacks:

- Apple Music: query the public iTunes Search API and return a direct track URL when an exact normalized title and artist match is available; otherwise return an Apple Music search URL.
- Spotify: return a Spotify search URL built from the canonical title and artist.
- YouTube Music: return a YouTube Music search URL built from the canonical title and artist.

Each returned link includes `linkType: direct | search` so the web UI does not present a search fallback as an exact resolved track.

## Current mock adapters

`packages/providers` includes deterministic mock adapters for YouTube Music, Spotify, and Apple Music. They exist to build and test the match API before real credentials, rate limits, and provider-specific edge cases enter the system.

### Mock YouTube Music

- Input URL format: `https://music.youtube.com/watch?v={id}`, plus basic `youtube.com` and `youtu.be` hostname detection.
- Lookup method: deterministic `resolveFromUrl` metadata for "Midnight City" by M83.
- Rate limits: none.
- Auth needs: none.
- Failure modes: unsupported or malformed URLs are rejected by provider detection before resolution.

### Mock Spotify

- Input URL format: `https://open.spotify.com/track/{id}`.
- Lookup method: deterministic `resolveFromUrl`; `searchTrack` echoes normalized metadata into a Spotify-shaped candidate.
- Rate limits: none.
- Auth needs: none.
- Failure modes: unsupported or malformed URLs are rejected by provider detection before resolution.

### Mock Apple Music

- Input URL format: `https://music.apple.com/{storefront}/song/{slug}/{id}`.
- Lookup method: deterministic `resolveFromUrl`; `searchTrack` echoes normalized metadata into an Apple Music-shaped candidate with slight duration variance.
- Rate limits: none.
- Auth needs: none.
- Failure modes: unsupported or malformed URLs are rejected by provider detection before resolution.

## Integration notes

### YouTube Music

- Input links are likely to be common in early use.
- Metadata access may be indirect depending on available APIs.
- We may need a hybrid approach:
  URL parsing, page metadata extraction, or API-backed lookup.

### Spotify

- Search APIs are strong and suitable for candidate lookup.
- ISRC can be very valuable when available.

### Apple Music

- Search quality is good, but auth and storefront handling should be planned early.

## Canonical resolution preference

When possible, resolve these fields from the source link:

- track title
- primary artists
- album
- duration
- ISRC
- release year

## Candidate ranking rules

- Exact ISRC should usually win immediately.
- Near-exact title plus artist plus close duration is a strong fallback.
- Live, remix, karaoke, sped-up, and cover variants should be penalized unless explicitly present in the source metadata.

## Failure handling

- If source metadata is incomplete, still search using the strongest available fields.
- If several candidates are close, return multiple results with confidence.
- If no confident match exists, return a structured "not found" state instead of guessing.

## Operational concerns

- Rate limits will matter.
- Caching should be added early.
- Provider-specific errors should not break the entire response.
