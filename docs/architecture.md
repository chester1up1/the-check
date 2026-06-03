# Архітектура

## Рекомендований stack

- Package manager: `pnpm`
- Monorepo: `Turborepo`
- Frontend: `Next.js` App Router + `TypeScript`
- UI: `styled-components` + `SCSS` for custom web UI, `Tailwind CSS` only as support layer for `shadcn/ui`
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

## Modular composition baseline

Поточна decomposition для основного vertical slice така:

- `packages/shared/src/providers.ts`: provider-level identifiers
- `packages/shared/src/tracks.ts`: canonical resolved track contract
- `packages/shared/src/match.ts`: request/response DTO і candidate schema
- `packages/shared/src/runtime.ts`: runtime health schemas

- `packages/matching/src/normalization.ts`: text і metadata normalization
- `packages/matching/src/scoring.ts`: confidence scoring rules
- `packages/matching/src/ranking.ts`: candidate ranking orchestration
- `packages/matching/src/constants.ts`: tuning knobs для scoring

- `packages/providers/src/adapters/*`: provider-specific URL handling stubs
- `packages/providers/src/services/odesli-resolver.ts`: universal-link resolver orchestration
- `packages/providers/src/services/apple-music-search.ts`: Apple Music fallback lookup
- `packages/providers/src/services/search-fallbacks.ts`: provider-agnostic fallback link generation
- `packages/providers/src/utils/*`: URL parsing і track formatting helpers

- `apps/api/src/match/match-request.parser.ts`: request validation boundary
- `apps/api/src/match/match-response.factory.ts`: response assembly + schema validation
- `apps/api/src/match/match-error.mapper.ts`: domain-to-HTTP error translation
- `apps/api/src/match/match.service.ts`: thin orchestration layer

- `apps/web/views/*`: route-level composition поверх FSD шарів
- `apps/web/widgets/*`: composable presentation blocks для landing/search/results shell
- `apps/web/features/track-match/*`: client-side match submission flow
- `apps/web/entities/track/*`: domain-facing result presentation
- `apps/web/shared/*`: ui primitives, assets, config і low-level helpers

## Web FSD baseline

`apps/web` переведено на Feature-Sliced Design, щоб зменшити зв'язність між route-файлами, UI kit і user flows.

- `apps/web/app`: Next.js App Router shell, route entrypoints, `globals.css`
- `apps/web/app`: Next.js App Router shell, route entrypoints, `globals.scss`
- `apps/web/views/*`: route-level composition без дрібної бізнес-логіки
- `apps/web/widgets/*`: великі UI-блоки на кшталт navigation wheel, home search, home results, placeholder page
- `apps/web/features/track-match/*`: paste-to-result use case, API config, submit-flow hook, search form
- `apps/web/entities/track/*`: presentation components для source track і provider match list
- `apps/web/shared/*`: styled-components registry, assets, shared config, SCSS tokens/mixins і optional shadcn-compatible UI helpers

Стильовий baseline для `apps/web`:

- custom route/widget/entity/feature UI стилізується через `styled-components`
- глобальні design tokens, keyframes і breakpoint rules живуть у `SCSS`
- `Tailwind CSS` більше не є primary styling layer для продуктового UI
- `Tailwind` зберігається тільки для сумісності з `shadcn/ui`, якщо ці примітиви потрібні

Правило залежностей для web-шару:

- `app` може імпортувати `views`, `widgets`, `features`, `entities`, `shared`
- `views` можуть композиційно використовувати `widgets`, `features`, `entities`, `shared`
- `widgets` можуть використовувати `features`, `entities`, `shared`
- `features` можуть використовувати `entities` і `shared`
- `entities` можуть використовувати тільки `shared`

Цей baseline зменшує зв'язність між шарами й дає прості точки розширення:

- новий provider додається через adapter/service шар без зміни matching package
- нові score rules додаються в `matching` без торкання API/web
- нові UI states додаються окремими components без розростання `app/page.tsx`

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
