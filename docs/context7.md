# Налаштування Context7

## Призначення

Context7 дає Codex доступ до актуальної документації бібліотек і framework-ів через MCP.

Для цього проєкту це особливо корисно, коли ми працюємо з:

- Next.js
- React
- Spotify APIs
- Apple Music APIs
- YouTube-related tooling
- auth, caching і deployment libraries

## Конфігурація проєкту

У цьому репозиторії є project-level Codex config за шляхом:

- `.codex/config.toml`

Налаштований MCP server:

- `context7`

## Обов'язкова environment variable

Додай цю змінну перед запуском Codex:

```env
CONTEXT7_API_KEY=your_key_here
```

Ти можеш тримати цю змінну у своєму локальному environment або підвантажувати її зі звичного shell profile.

## Форма config

Config використовує локальний `stdio` MCP process:

```sh
npx -y @upstash/context7-mcp
```

API key передається через environment variable:

- `CONTEXT7_API_KEY`

## Рекомендації з використання

Коли просиш код, setup steps, library APIs або integration examples, згадуй:

- `use context7`

Приклади:

- `Set up a Next.js app router API route for track matching. use context7`
- `Show the latest Spotify search API pattern in TypeScript. use context7`

## Примітки

- Якщо Codex уже був відкритий до того, як цей config додали, перезапусти session або app, щоб MCP config перезавантажився.
- Якщо MCP server не з'являється, спочатку перевір, що `CONTEXT7_API_KEY` заданий в environment, з якого запускається Codex.
- Якщо ти також налаштовував Context7 глобально, тримай transport консистентним і там теж, бажано `stdio` на Windows.
