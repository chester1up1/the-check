# Roadmap

## Phase 0

- Define product and technical direction
- Prepare repository working files

## Phase 1

- Initialize frontend and backend project structure
- Add shared TypeScript config
- Add shared schemas and provider adapter contracts
- Start matching normalization and scoring tests
- Add mock provider adapters and provider detection

## Phase 2

- Harden normalization utilities
- Harden initial scoring engine
- Build match API orchestration with mock adapters
- Expose `POST /api/match-track`

## Phase 3

- Connect web paste form to ranked results
- Add low-confidence and not-found states
- Add copy/open/share actions for matched links

## Phase 4

- Add first real provider adapter
- Add Spotify adapter
- Add Apple Music adapter

## Phase 5

- Add Supabase, Drizzle, and Redis
- Add persistence, recent searches, and sharing flows
- Add Supabase Auth when friend groups or user-owned history are needed
