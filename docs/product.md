# Нотатки по продукту

## Візія

Дозволити друзям ділитися музикою, не думаючи про те, якою streaming platform користується кожен із них.

## Основна user story

Як користувач, я хочу вставити music link і миттєво отримати еквівалентні посилання для інших платформ, щоб я міг надіслати одну пісню друзям без platform friction.

## Поточний UX baseline

Продукт уже має виразну візуальну shell:

1. Смілива landing surface з editorial hero copy і motion.
2. Один input для вставленого track URL.
3. Result panel, який перемикається з ambient animation на resolved track data.
4. Direct platform destinations для Apple Music, Spotify і YouTube Music, коли вони доступні.
5. Radial navigation shell, яка робить застосунок схожим на окремий світ, а не просто utility form.

## MVP features

- вставити track URL
- визначити source provider
- резолвити canonical track metadata
- повернути кросплатформні links
- ранжувати matches за confidence
- відкрити matched provider destination

## Статус UX

Уже присутнє:

- виразна brand-like visual system
- робоча paste-to-result interaction
- result card з artwork, title, artists, album і platform actions
- placeholder route shell для майбутніх about/profile/followers surfaces

Ще бракує для повноти MVP:

- copy/share actions
- явний low-confidence state
- явний not-found state
- recent searches

## Later features

- playlists і albums
- shared rooms з друзями
- group recommendations
- saved favorites
- auth і profiles

## Non-goals для MVP

- повноцінний social feed
- streaming playback всередині застосунку
- складні moderation tools
