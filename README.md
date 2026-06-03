# The Check

Застосунок для обміну музикою між друзями з кросплатформними посиланнями на треки.

## Ціль продукту

Вставити посилання на пісню з одного провайдера і отримати еквівалентні переходи на той самий трек на інших платформах настільки швидко, щоб це відчувалося миттєво в сценаріях шерингу через чат.

## Tech stack

- Monorepo: `pnpm` + `Turborepo`
- Frontend: `Next.js` App Router + `TypeScript`
- UI: `styled-components` + `SCSS`, `Tailwind CSS` only as support layer for `shadcn/ui`
- Backend: `NestJS` + `TypeScript`
- Database: `Supabase Postgres`
- ORM: `Drizzle ORM`
- Validation: `Zod`
- Cache: `Redis`
- Testing: `Vitest` + `Playwright`

## Структура репозиторію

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

## Apps і packages

- `apps/web`: публічний web-застосунок із form для вставки посилання, card з результатом і дослідницькою navigation shell
- `apps/api`: `NestJS` API для валідації URL, резолву треку, orchestration ранжування та health checks
- `packages/shared`: спільні schema, DTO, provider IDs і response contracts
- `packages/matching`: нормалізація та confidence scoring
- `packages/providers`: provider adapter contracts і поточна інтеграція universal-link resolver

## Modular decomposition

Поточний vertical slice тепер розкладено на менші логічні модулі, щоб краще дотримуватися SOLID і спростити масштабування:

- `packages/shared/src`: окремі модулі для provider IDs, track contracts, match contracts і runtime schemas
- `packages/matching/src`: окремі модулі для constants, normalization, scoring, ranking і matching types
- `packages/providers/src`: contracts, errors, URL utils, provider adapters, resolver services і search fallback builders
- `apps/api/src/match`: request parsing, candidate mapping, response factory, error mapping і тонкий orchestration service
- `apps/web`: Feature-Sliced Design структура з `app`, `views`, `widgets`, `features`, `entities` і `shared` шарами
  з `styled-components` для custom UI та `SCSS` для global styles, tokens і responsive rules

Це дає:

- менші та передбачувані entry points
- простіше тестування без підняття зайвих залежностей
- чисті extension points під нові provider adapters, result states і UI flows

У web-шарі зараз використовується FSD baseline:

- `app`: тільки routing, layout і global styles
- `views`: route-level composition
- `widgets`: великі compositional UI-блоки сторінок
- `features`: user actions і сценарії, наприклад track match flow
- `entities`: domain-facing UI для track/result presentation
- `shared`: ui-kit, config, assets і low-level utilities

Стратегія стилізації в `apps/web` тепер така:

- `styled-components`: основний спосіб стилізації custom views/widgets/features/entities
- `SCSS`: глобальні tokens, reset, animations і breakpoint-driven rules
- `Tailwind CSS`: лишається лише як support layer для `shadcn/ui`, коли ці примітиви справді потрібні

## Поточний стан

Поточний vertical slice уже працює end-to-end:

- `apps/web` має робочий paste-to-result flow, підключений до API
- `apps/api` віддає `POST /api/match-track` і валідовує межі request/response через `Zod`
- перший server-side resolver використовує Songlink/Odesli, щоб повертати реальні переходи на Apple Music, Spotify і YouTube Music
- `packages/matching` ранжує отримані candidates через provider-agnostic normalization і scoring
- `packages/providers` ізолює URL detection та resolver integration від UI-коду

Візуальний baseline теж уже вийшов за межі простого scaffold:

- темна editorial/brutalist landing composition
- hot pink, peach, cream і deep taupe design tokens
- ripple texture background і music-themed Lottie motion
- fixed radial navigation wheel, спільне для всіх route-ів
- мінімальні placeholder-поверхні для `About`, `Profile` і `Followers`, щоб shell уже відчувався як продукт, а не demo page

## Що вже реально є, а що ще pending

Уже на місці:

- live web-to-API flow
- реальні кросплатформні посилання через server-side universal-link service
- спільні schema і types
- ранні matching і provider tests

Ще pending:

- direct provider adapters для Spotify, Apple Music і YouTube Music
- copy/share actions в UI
- low-confidence і not-found result states
- Supabase, Drizzle, Redis, auth і persistent user data

## Швидкий старт

```bash
pnpm install
npm run dev
```

На Windows також можна запустити однією командою з кореня:

```powershell
.\dev.cmd
```

Щоб відкрити окреме terminal-вікно і тримати проєкт запущеним там, використовуй:

```powershell
.\dev-window.cmd
```

Або через npm script:

```powershell
npm run dev:window
```

Це запускає web-застосунок на `http://localhost:3000` і API на `http://localhost:4000`.

## Рекомендований порядок наступних кроків

1. Додати багатші result states і sharing actions у поточний web flow.
2. Посилити `packages/matching` додатковими кейсами для normalization і scoring.
3. Покрити API кращими error cases для некоректного input і unsupported URL.
4. Замінити або доповнити universal-link resolver прямими provider adapters.
5. Додати persistence, caching і auth після того, як базовий paste-to-result loop стане достатньо стабільним.
