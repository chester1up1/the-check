# Журнал сесій

## 2026-06-02

### Зроблено сьогодні

- Оновлено основну документацію так, щоб вона відповідала поточному продукту, а не початковому scaffold framing.
- Задокументовано активний visual direction: dark editorial/brutalist shell, ripple texture, Lottie motion і radial navigation wheel.
- Задокументовано, що paste-to-result flow уже зібраний end-to-end між web app і API.
- Уточнено, що Songlink/Odesli це поточний server-side resolver, із підтримкою Apple Music search fallback.
- Roadmap перебудовано навколо поточного baseline: далі richer result states, direct provider adapters пізніше.

### Поточний стан

- Репозиторій уже має реальний vertical slice, а не лише setup work.
- Web UI уже передає виразну product identity.
- Backend уже повертає реальні cross-platform destinations для підтримуваних URL.
- Найбільші прогалини зараз це глибина result states, direct adapters і persistence.

### Наступного разу

1. Додати явні low-confidence і not-found states у results panel.
2. Додати copy/share actions для matched links.
3. Розширити matching і API tests на edge cases і resolver failures.
4. Вирішити, що буде наступним інтеграційним кроком: direct provider adapters чи persistence/caching.

## 2026-04-29

### Зроблено сьогодні

- Підтверджено напрям продукту: вставити одне music link і повернути еквівалентні посилання на інших providers із confidence scoring.
- Зібрано scaffold для workspace на `pnpm` + `Turborepo` навколо запланованої структури:
  `apps/web`, `apps/api`, `packages/shared`, `packages/matching` і `packages/providers`.
- Додано початковий `Next.js` App Router web app з mock paste-to-results flow.
- Додано початковий `NestJS` API з health і mock match endpoints.
- Додано спільні `Zod` schemas і shared domain types.
- Додано provider-agnostic matching logic для metadata normalization, scoring і ranking.
- Додано provider adapter contracts, provider detection і deterministic mock adapters для YouTube Music, Spotify і Apple Music.
- Додано ранні tests для matching, providers і match API orchestration.
- Оновлено core docs: `README`, architecture, roadmap і integration strategy.
- Встановлено dependencies і перевірено локальний development setup для web/API.

### Поточний стан

- Перший vertical slice був mocked, але вже був зібраний через основні шари.
- Реальні provider integrations на той момент ще не були реалізовані.
- Supabase, Drizzle, Redis, auth і persistent sharing flows тоді ще були майбутньою роботою.
- Запланована API surface це `POST /api/match-track`.
- Першою UI surface був paste-to-result experience.

### Наступного разу

1. Прогнати повний verification set: root typecheck, web typecheck, API typecheck/tests, matching tests і provider tests.
2. Посилити `packages/matching` новими кейсами для title noise, featuring syntax, duration tolerance, remixes, covers і live versions.
3. Покращити API error tests для malformed bodies і unsupported providers.
4. Додати багатші web states для low confidence, not found, copy, open і share actions.
5. Вирішити, який real provider adapter реалізовувати першим.
