# Стратегія інтеграцій

## Цільові providers для першої ітерації

- YouTube Music
- Spotify
- Apple Music

## Live Songlink/Odesli resolver

API використовує Songlink/Odesli на server-side для першого реального paste-to-result slice.

- Формат input URL: публічні track URL від YouTube Music, Spotify і Apple Music.
- Lookup method: `GET https://api.song.link/v1-alpha.1/links?url={encodedTrackUrl}&userCountry=US`.
- Returned data: canonical title, artist, artwork за наявності, а також direct links для платформ, які знайшов Odesli.
- Rate limits: unauthenticated requests підходять для discovery і local development; для production варто додати Odesli API key і cache responses.
- Auth needs: для поточного development slice key не потрібен.
- Failure modes: upstream timeout, upstream rejection, malformed upstream response, missing artwork або валідний track, доступний лише на частині цільових платформ.

API має повертати лише ті links, які підтверджені resolver-ом. Web UI відображає явні unavailable states для target platforms, які Odesli не повернув.

Поточний discovery slice явно використовує US storefront для deterministic results. У наступній ітерації storefront можна буде вибирати з locale користувача.

Коли Odesli пропускає target platform, server застосовує provider-specific fallbacks:

- Apple Music: запитує публічний iTunes Search API і повертає direct track URL, коли доступний exact normalized match за title і artist; інакше повертає Apple Music search URL.
- Spotify: повертає Spotify search URL, побудований із canonical title і artist.
- YouTube Music: повертає YouTube Music search URL, побудований із canonical title і artist.

Кожне повернуте посилання включає `linkType: direct | search`, щоб web UI не показував search fallback як exact resolved track.

## Поточні mock adapters

`packages/providers` містить deterministic mock adapters для YouTube Music, Spotify і Apple Music. Вони потрібні, щоб будувати і тестувати match API до того, як у систему зайдуть реальні credentials, rate limits і provider-specific edge cases.

### Mock YouTube Music

- Формат input URL: `https://music.youtube.com/watch?v={id}`, плюс базове визначення hostname для `youtube.com` і `youtu.be`.
- Lookup method: deterministic `resolveFromUrl` metadata для "Midnight City" від M83.
- Rate limits: відсутні.
- Auth needs: відсутні.
- Failure modes: unsupported або malformed URL відхиляються provider detection ще до resolution.

### Mock Spotify

- Формат input URL: `https://open.spotify.com/track/{id}`.
- Lookup method: deterministic `resolveFromUrl`; `searchTrack` віддзеркалює normalized metadata у Spotify-shaped candidate.
- Rate limits: відсутні.
- Auth needs: відсутні.
- Failure modes: unsupported або malformed URL відхиляються provider detection ще до resolution.

### Mock Apple Music

- Формат input URL: `https://music.apple.com/{storefront}/song/{slug}/{id}`.
- Lookup method: deterministic `resolveFromUrl`; `searchTrack` віддзеркалює normalized metadata в Apple Music-shaped candidate з невеликою варіацією duration.
- Rate limits: відсутні.
- Auth needs: відсутні.
- Failure modes: unsupported або malformed URL відхиляються provider detection ще до resolution.

## Нотатки по інтеграціях

### YouTube Music

- Input links імовірно будуть частими на ранньому етапі.
- Доступ до metadata може бути непрямим залежно від доступних APIs.
- Може знадобитися hybrid approach:
  URL parsing, page metadata extraction або API-backed lookup.

### Spotify

- Search APIs сильні й добре підходять для candidate lookup.
- ISRC може бути дуже цінним сигналом, коли він доступний.

### Apple Music

- Якість search хороша, але auth і storefront handling варто продумати рано.

## Перевага canonical resolution

Коли це можливо, з source link треба резолвити такі поля:

- track title
- primary artists
- album
- duration
- ISRC
- release year

## Правила ranking кандидатів

- Exact ISRC зазвичай має перемагати одразу.
- Near-exact title плюс artist плюс близька duration це сильний fallback.
- Live, remix, karaoke, sped-up і cover variants мають штрафуватися, якщо вони явно не присутні в source metadata.

## Обробка failure cases

- Якщо source metadata неповна, все одно треба шукати за найсильнішими доступними полями.
- Якщо кілька candidates близькі, треба повертати кілька результатів із confidence.
- Якщо впевненого match немає, треба повертати структурований "not found" state замість вгадування.

## Операційні моменти

- Rate limits будуть важливими.
- Caching варто додати рано.
- Provider-specific errors не повинні ламати всю response.
