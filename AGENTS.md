# AGENTS

## Контекст проєкту

Цей проєкт - це сайт для обміну музикою між друзями.

Головна відмінність:
за посиланням на пісню з однієї платформи застосунок має знаходити еквівалентні посилання на інших музичних платформах.

Приклад:

- input: посилання на трек з YouTube Music
- output: посилання на той самий трек у Spotify, Apple Music та інших providers

## Поточна фаза

Ми все ще в фазі discovery та foundation buildout, але базовий application code уже існує.

У репозиторії вже є перший working vertical slice:

- web paste-to-result flow
- API для match endpoint
- shared packages для matching і providers

## Пріоритети продукту

1. Надійний cross-platform matching пісень.
2. Швидкий paste-to-result experience.
3. Чистий sharing UX для friend groups.
4. Extensible provider architecture.

## Технічні припущення

- Віддавати перевагу TypeScript у frontend і backend, якщо користувач не попросить інакше.
- Використовувати `pnpm` monorepo з `Turborepo` від самого початку.
- Будувати frontend на `Next.js` App Router.
- Використовувати `shadcn/ui` і `Tailwind CSS` для web UI layer.
- Будувати backend API і matching services на `NestJS`.
- Використовувати `Supabase Postgres` як primary database.
- Використовувати `Drizzle ORM` для доступу до бази та керування schema.
- Використовувати `Zod` для shared runtime validation на межах застосунку.
- Використовувати `Redis` для cache-first performance у matching і short-lived lookup data.
- Використовувати `Vitest` для unit tests і `Playwright` для end-to-end flows.
- Проєктувати matching engine як provider-agnostic service.
- Не хардкодити логіку для однієї платформи у shared matching code.
- Тримати provider integrations ізольованими за adapters.
- Віддавати перевагу confidence scoring над binary exact-match припущеннями.

## Бажана структура workspace

- `apps/web`: `Next.js` frontend
- `apps/api`: `NestJS` backend
- `packages/shared`: shared types, DTO, schemas і utilities
- `packages/matching`: normalization, scoring і provider-agnostic matching logic
- `packages/providers`: provider adapters і provider-specific integration helpers

## Стратегія matching

Matching треків загалом має йти в такому порядку:

1. Розпарсити input URL і визначити source provider.
2. Отримати canonical metadata із source:
   title, artists, album, duration, ISRC за наявності, release year.
3. Нормалізувати metadata:
   lowercase, trim, remove noise tokens, normalize featuring syntax.
4. Шукати на інших providers, використовуючи normalized metadata.
5. Ранжувати candidates за weighted signals:
   ISRC, title similarity, artist similarity, duration distance, album similarity.
6. Повертати best matches разом із confidence і raw candidates, коли це корисно.

## Очікування до коду

- Тримати архітектуру простою на старті.
- Будувати thin vertical slices перед розширенням feature set.
- Рано додавати tests навколо normalization і scoring.
- Уникати зв'язування UI logic із provider-specific fields.
- Не пускати provider credentials, tokens і rate-limit handling у shared matching code.
- Віддавати перевагу винесенню reusable domain logic у shared packages замість дублювання між apps.

## Workflow документації

- Віддавати перевагу Context7 для актуальної документації бібліотек і framework-ів, коли реалізація залежить від package APIs або setup details.
- У prompts, пов'язаних із library usage, setup, configuration або SDK integration, явно використовувати фразу `use context7`.

## Коли редагуєш цей repo

- Тримай docs синхронізованими з будь-якою архітектурною зміною.
- Якщо додається provider integration, задокументуй:
  input URL format, lookup method, rate limits, auth needs і failure modes.
- Якщо стартує новий етап implementation або змінюється архітектурний baseline, спочатку онови `README.md` і `docs/architecture.md`.
