# The Check

Music sharing app for friends with cross-platform link matching.

## Product goal

Users paste a song link from one provider and get equivalent links for the same track on other platforms. The first release is optimized for fast paste-to-result UX and reliable matching confidence.

## Tech stack

- Monorepo: `pnpm` + `Turborepo`
- Frontend: `Next.js` App Router + `TypeScript`
- UI: `shadcn/ui` + `Tailwind CSS`
- Backend: `NestJS` + `TypeScript`
- Database: `Supabase Postgres`
- ORM: `Drizzle ORM`
- Validation: `Zod`
- Cache: `Redis`
- Testing: `Vitest` + `Playwright`

## Repository layout

```text
.
|- apps/
|  |- api/
|  \- web/
|- packages/
|  |- matching/
|  |- providers/
|  \- shared/
|- docs/
|- package.json
|- pnpm-workspace.yaml
\- turbo.json
```

## Apps and packages

- `apps/web`: public web app for paste, results, and sharing flows
- `apps/api`: NestJS API for provider resolution, matching, scoring, and health endpoints
- `packages/shared`: shared schemas, DTOs, and environment helpers
- `packages/matching`: normalization and confidence scoring
- `packages/providers`: provider adapter contracts and provider-specific helpers

## Current status

The foundation scaffold is in place:

- `pnpm` workspace and Turborepo scripts
- `apps/web` Next.js App Router app with a working mock paste-to-results form
- `apps/web` brutalist landing page with a local ripple texture and music-themed Lottie animation
- `apps/api` NestJS app with health and mock match endpoints
- `packages/shared` Zod schemas and shared domain types
- `packages/matching` initial normalization, scoring, ranking logic, and tests
- `packages/providers` provider adapter contract, provider detection, and mock adapters
- server-side Songlink/Odesli resolution for real Apple Music, Spotify, and YouTube Music links

Direct provider API integrations, database wiring, Redis caching, and auth are still pending. The first live resolver uses Songlink/Odesli server-side so the paste flow can return real cross-platform links without exposing provider credentials in the browser.

Daily handoff notes are tracked in `docs/session-log.md`.

## Getting started

```bash
pnpm install
pnpm dev
```

This runs the web app and API through Turborepo.

## MVP scope

- paste a track URL
- detect source provider
- resolve canonical metadata
- search other providers
- rank candidates by confidence
- show alternative links with confidence and quick actions

## Suggested next build order

1. Harden `packages/matching` with more normalization and scoring test cases.
2. Add richer low-confidence and not-found states in the UI.
3. Add copy/open/share actions for matched links.
4. Replace mock searches with real YouTube Music, Spotify, and Apple Music adapters.
5. Add Supabase, Drizzle, Redis, and auth after the paste-to-result flow proves useful.
