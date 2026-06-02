# Architecture

## Recommended stack

- Package manager: pnpm
- Monorepo: Turborepo
- Frontend: Next.js App Router + TypeScript
- UI: shadcn/ui + Tailwind CSS
- Backend: NestJS + TypeScript
- API: REST initially
- Database: Supabase Postgres
- ORM: Drizzle ORM
- Validation: Zod
- Cache: Redis
- Testing: Vitest + Playwright

## Current workspace layout

- `apps/web`
- `apps/api`
- `packages/shared`
- `packages/matching`
- `packages/providers`

The repository already contains the workspace scaffold, starter web and API apps, a mock paste-to-results UI, shared schemas, matching helpers, provider adapter types, mock adapters, a mock `POST /api/match-track` endpoint, and early matching/provider/API tests.

The web landing page uses a brutalist visual system with pink and taupe tokens, a project-local ripple texture, and a project-local music-themed Lottie JSON animation rendered with `lottie-react`.

The root web layout owns a fixed bottom-right radial navigation wheel shared by desktop and mobile routes. The wheel links to `Home`, `About`, `Profile`, and `Followers`; secondary routes are intentionally minimal placeholders during discovery.

The first live paste-to-result slice resolves cross-platform links server-side through Songlink/Odesli. This keeps the web client provider-agnostic and avoids shipping Spotify, Apple Music, or YouTube credentials to the browser. Provider adapters remain the long-term boundary for direct integrations and are still used by unit-level matching tests.

## Package boundaries

- `apps/web` owns the paste-to-result UI, share UX, and browser-facing states.
- `apps/api` owns HTTP endpoints, request validation, orchestration, caching, persistence, and auth enforcement.
- `packages/shared` owns provider IDs, DTOs, Zod schemas, and cross-app domain types.
- `packages/matching` owns provider-agnostic metadata normalization, candidate scoring, and ranking.
- `packages/providers` owns provider adapter contracts and provider-specific URL parsing, source resolution, and search helpers.

Provider-specific logic must not leak into `packages/matching`; it should enter matching only as canonical or normalized metadata.

## Core modules

### 1. Provider detection

Receives a pasted URL and determines which music service it belongs to.

### 2. Source resolver

Turns the source URL into normalized track metadata.

Expected output shape:

- provider
- providerTrackId
- title
- artists[]
- album
- durationMs
- isrc
- releaseYear
- artworkUrl

### 3. Metadata normalizer

Cleans titles and artist names for matching.

Examples:

- remove "(Official Audio)"
- normalize "feat.", "ft.", and "featuring"
- collapse extra whitespace
- standardize punctuation where useful

### 4. Provider search adapters

Each adapter searches one external platform using normalized metadata.

Suggested adapter interface:

```ts
type SearchCandidate = {
  provider: string;
  trackId: string;
  url: string;
  title: string;
  artists: string[];
  album?: string;
  durationMs?: number;
  isrc?: string;
};

interface ProviderAdapter {
  provider: string;
  canHandleUrl(url: string): boolean;
  resolveFromUrl(url: string): Promise<ResolvedTrack>;
  searchTrack(input: NormalizedTrack): Promise<SearchCandidate[]>;
}
```

### 5. Match scorer

Ranks candidates by weighted signals.

Suggested signal weights:

- ISRC exact match: very high
- title similarity: high
- primary artist similarity: high
- duration proximity: medium
- album similarity: low to medium

### 6. Match orchestration

The API should coordinate the full flow without embedding provider details:

1. Validate the request with shared Zod schemas.
2. Resolve canonical metadata and available platform links through the registered server-side resolver.
3. Normalize the source metadata.
4. Rank returned links with `packages/matching`.
5. Return explainable confidence scores and safe fallback states.

For the current live slice, Songlink/Odesli is the registered resolver. Direct provider adapters can replace or supplement it later without changing the browser contract.

### 7. Match API

Single API surface for the frontend:

`POST /api/match-track`

Request:

```json
{
  "url": "https://music.youtube.com/watch?v=example"
}
```

Response:

```json
{
  "source": {},
  "matches": [],
  "confidenceThreshold": 0.72
}
```

## Design principles

- Keep provider integrations isolated.
- Prefer deterministic transforms before fuzzy scoring.
- Cache source resolution and provider search responses.
- Make scoring explainable for debugging.
- Prefer confidence scoring over exact-match assumptions.
- Return structured low-confidence and not-found states instead of guessing.

## Auth timing

Auth is intentionally not part of the first proof. The first product risk is reliable paste-to-result matching, so authentication should be added after the basic matching flow works end-to-end.

Plan to introduce Supabase Auth when the product needs user-owned data:

- saved searches
- recent history across devices
- friend groups
- private share sessions
- user profiles or collections

At that point, `apps/web` should handle sign-in UI and session state, while `apps/api` verifies Supabase JWTs before accessing user-specific records.

## Near-term implementation plan

1. Expand matching tests around title noise, featuring syntax, duration tolerance, ISRC, remixes, covers, and live versions.
2. Add richer low-confidence, not-found, copy, open, and share states in the UI.
3. Add API-level tests around unsupported providers and malformed request bodies.
4. Add real provider adapters and cache/database layers once the vertical slice is stable.
5. Add auth only when saved searches, friend groups, or private shares need user ownership.
