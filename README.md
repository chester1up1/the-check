# The Check

Застосунок для обміну музикою між друзями з кросплатформними посиланнями на треки.

## Ціль продукту

Вставити посилання на пісню з одного провайдера і отримати еквівалентні переходи на той самий трек на інших платформах настільки швидко, щоб це відчувалося миттєво в сценаріях шерингу через чат.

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
## Visual System Notes

- `apps/web` now uses a neo-digital product shell with glass panels, signal-style gradients, metric blocks, and confidence-led result surfaces.
- Decorative realtime motion is handled with `Three.js` in client components only, so the business flow and API contract stay unchanged.
- Mobile layouts keep the same visual language but reduce 3D density and motion intensity to protect performance.
- The current root commands remain the same: `npm run dev`, `.\dev.cmd`, and `npm run dev:window`.
