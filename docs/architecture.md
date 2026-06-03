# Архітектура

## Рекомендований stack

- Package manager: `pnpm`
- Monorepo: `Turborepo`
- Frontend: `Next.js` App Router + `TypeScript`
- UI: `shadcn/ui` + `Tailwind CSS`
- Backend: `NestJS` + `TypeScript`
- API: REST initially
- Database: `Supabase Postgres`
- ORM: `Drizzle ORM`
- Validation: `Zod`
- Cache: `Redis`
- Testing: `Vitest` + `Playwright`

## Поточна структура workspace

- `apps/web`
- `apps/api`
- `packages/shared`
- `packages/matching`
- `packages/providers`

Репозиторій уже не є просто scaffold. Поточна база вже включає:

- робочу web form, підключену до backend
- live `POST /api/match-track` flow
- спільні request/response schema
- provider-agnostic ranking logic
- provider detection і server-side cross-platform link resolution
- placeholder product routes всередині shared navigation shell

## Поточна product shell

Активний візуальний напрям зараз такий: dark editorial/brutalist interface:

- `apps/web/app/page.tsx` це split-screen landing surface з hero copy ліворуч і result visualization праворуч
- `apps/web/app/globals.css` визначає поточні tokens: hot pink, peach, cream, ink, taupe і muted green-gray borders
- локальні ripple texture і Lottie animation додають рух і атмосферу без залежності від зовнішніх UI assets
- `apps/web/components/navigation-wheel.tsx` відповідає за fixed bottom-right radial navigation control, спільний для всього застосунку
- `apps/web/components/placeholder-page.tsx` дає secondary routes ту саму візуальну мову, поки discovery content ще мінімальний

Ця shell важлива архітектурно, бо вона задає app-level layout і interaction model ще до появи account, sharing або group features.

## Межі package-ів

- `apps/web` відповідає за browser-facing experience: input, loading, result display, route shell і майбутній sharing UX
- `apps/api` відповідає за HTTP endpoints, input validation, orchestration, error mapping і майбутню інтеграцію cache/persistence/auth
- `packages/shared` відповідає за provider IDs, DTO, Zod schemas і cross-app domain contracts
- `packages/matching` відповідає за provider-agnostic normalization, scoring і ranking
- `packages/providers` відповідає за provider URL detection, adapter contracts і resolver/provider integration details

Provider-specific logic не повинна протікати в `packages/matching`. Matching має споживати canonical metadata, а не provider quirks.

## Поточний match flow

1. Web-застосунок відправляє вставлений URL у `POST /api/match-track`.
2. `apps/api` валідовує body через `matchRequestSchema`.
3. `packages/providers` визначає source provider за URL.
4. Поточний server-side resolver викликає Songlink/Odesli для отримання cross-platform metadata і доступних links.
5. Відсутнє покриття Apple Music доповнюється через iTunes Search fallback.
6. Search fallbacks генеруються, коли direct provider link недоступний.
7. `packages/matching` нормалізує metadata і ранжує отримані candidates.
8. API повертає source track, ranked matches і confidence threshold назад у web-застосунок.

## Поточний endpoint contract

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

## Resolver strategy прямо зараз

Перша production-facing integration зараз побудована на universal-link resolver, а не на прямих provider APIs.

Чому це корисно на цьому етапі:

- це рано дає продукту реальний end-to-end value loop
- це не пускає credentials у browser
- це дозволяє browser лишатися provider-agnostic
- це відкладає provider-specific auth і роботу з rate limits, поки core UX ще валідовується

Чому це не фінальна форма:

- confidence і якість metadata настільки хороші, наскільки хороші upstream resolver data
- provider-specific coverage і failure handling поки частково непрозорі
- у довгостроковій перспективі matching усе ще потребує first-party adapters за межами `packages/providers`

## Принципи дизайну системи

- Тримати provider integrations ізольованими.
- Віддавати перевагу deterministic transforms перед fuzzy scoring.
- Робити scoring explainable для debugging.
- Віддавати перевагу confidence scoring замість binary exact-match припущень.
- Повертати структуровані fallback states замість вгадування.
- Розвивати продукт thin vertical slices, а не широкими незавершеними системами.

## Найближчий план реалізації

1. Додати багатші result states: low confidence, not found, copy, open і share actions.
2. Розширити matching tests для noise tokens, featuring syntax, remixes, covers, live versions і duration tolerance.
3. Покращити API tests для unsupported providers, resolver failures і malformed request bodies.
4. Додати direct provider adapters без зміни browser contract.
5. Підключити Supabase, Drizzle, Redis і auth лише після того, як paste-to-result loop покаже стабільність.
## Visual Shell Addendum

- `apps/web/app/globals.css` now defines the shared visual tokens for the premium neo-digital shell: dark signal background layers, glass surfaces, dock navigation, metric tiles, and motion helpers.
- `apps/web/components/three-hero-scene.tsx` is the dedicated decorative 3D layer. It uses plain `Three.js` with responsive resize handling, pointer-based parallax, and cleanup on unmount.
- `apps/web/app/page.tsx` still owns the existing paste-to-result experience and keeps the same `POST /api/match-track` dependency. The redesign changes presentation, not business logic.
- Secondary routes reuse `apps/web/components/placeholder-page.tsx`, so future account and social features inherit one consistent UI system without forking layout logic.
