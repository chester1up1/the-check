"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MusicLottie } from "@/components/music-lottie";
import type { MatchResponse } from "@the-check/shared";
import type { FormEvent } from "react";
import { useState } from "react";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";
const targetProviders = [
  { id: "apple-music", label: "Apple Music" },
  { id: "spotify", label: "Spotify" },
  { id: "youtube-music", label: "YouTube Music" }
] as const;

export default function HomePage() {
  const [trackUrl, setTrackUrl] = useState("");
  const [response, setResponse] = useState<MatchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const result = await fetch(`${apiBaseUrl}/api/match-track`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ url: trackUrl })
      });

      if (!result.ok) {
        const body = await result.json().catch(() => null);
        throw new Error(body?.message ?? "Не вдалося знайти цю пісню.");
      }

      setResponse((await result.json()) as MatchResponse);
    } catch (caughtError) {
      setResponse(null);
      setError(caughtError instanceof Error ? caughtError.message : "Щось пішло не так.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden px-2 py-2 sm:px-7 sm:py-7">
      <div className="ripple-layer" />
      <section className="relative mx-auto grid w-full min-w-0 max-w-[1440px] overflow-hidden border border-[var(--border)] bg-[var(--background)] lg:h-[calc(100vh-3.5rem)] lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid min-h-0 min-w-0 grid-rows-[auto_minmax(0,1fr)_auto] border-b border-[var(--border)] lg:border-r lg:border-b-0">
          <header className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-3 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--muted-foreground)] sm:px-7 sm:text-xs sm:tracking-[0.24em]">
            <span>Музичний обмінник</span>
            <span className="shrink-0 bg-[var(--peach)] px-2 py-1">01 / 2026</span>
          </header>

          <div className="hero-copy px-3 py-7 sm:px-7 sm:py-14 xl:px-12">
            <p className="mb-4 inline-block rounded-md bg-[var(--peach)] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ink)] sm:mb-5 sm:text-xs sm:tracking-[0.22em]">
              Слухай всюди
            </p>
            <h1 className="hero-title max-w-4xl text-[clamp(2.85rem,13vw,4.3rem)] font-black leading-[0.86] tracking-[-0.1em] text-[var(--cream)] uppercase sm:text-[clamp(4.3rem,10vw,9.6rem)] sm:leading-[0.82]">
              Музика
              <br />
              порятунок
              <br />
              <span className="text-outline">душі</span>
            </h1>
            <p className="mt-6 max-w-xl border-l-2 border-[var(--pink)] pl-3 text-sm leading-snug text-[var(--muted-foreground)] sm:mt-8 sm:pl-4 sm:text-lg">
              Встав посилання на трек. Ми знайдемо його на інших платформах, щоб друзі слухали там, де їм зручно.
            </p>
          </div>
          <p className="font-[var(--font-display)] text-3xl text-[var(--primary)]">Music worth passing on.</p>
          <div className="rounded-full border px-4 py-2 text-[var(--accent)]">Night Tape</div>
        </div>

          <div className="search-panel border-t border-[var(--border)] p-3 sm:p-7">
            <Card className="mx-auto w-full max-w-xl">
              <CardHeader>
                <CardTitle>Знайти трек</CardTitle>
                <CardDescription>Встав посилання на пісню, щоб знайти її на інших музичних платформах.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="grid gap-4" onSubmit={handleSubmit}>
                  <div className="grid gap-2">
                    <Label htmlFor="track-url">Посилання на трек</Label>
                    <Input
                id="track-url"
                placeholder="spotify.com / music.youtube.com / music.apple.com"
                value={trackUrl}
                onChange={(event) => setTrackUrl(event.target.value)}
              />
                  </div>
              <Button className="w-full" disabled={isLoading || !trackUrl}>
                {isLoading ? "Шукаємо..." : "Знайти"}
              </Button>
            {error ? <p className="mt-4 text-sm text-destructive">{error}</p> : null}

                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        <aside className="relative flex min-h-[330px] min-w-0 flex-col justify-between overflow-hidden bg-[var(--taupe)] text-[var(--cream)] sm:min-h-[460px]">
          <div className="flex items-center justify-between border-b border-[var(--border)] px-3 py-3 text-[10px] font-bold uppercase tracking-[0.18em] sm:px-7 sm:text-xs sm:tracking-[0.24em]">
            <span>{response ? "Знайдений трек" : "Звукова хвиля"}</span>
            <span>∞</span>
          </div>
          <div className="relative flex flex-1 items-center justify-center p-5 sm:p-6">
            {response ? (
              <>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-40">
                  <div className="w-[150%] max-w-[520px] sm:max-w-[760px]">
                    <MusicLottie />
                  </div>
                </div>
                <div className="relative grid w-full max-w-xl gap-4 rounded-xl border border-[var(--border)] bg-[rgb(18_25_25_/_0.84)] p-3 shadow-[0_18px_60px_rgb(0_0_0_/_0.3)] backdrop-blur-sm sm:gap-5 sm:p-5">
                <div className="grid grid-cols-[84px_1fr] gap-3 rounded-md border border-[var(--border)] bg-[var(--muted)] p-2 sm:grid-cols-[112px_1fr] sm:gap-4 sm:p-3">
                  {response.source.artworkUrl ? (
                    <img
                      alt={`Обкладинка ${response.source.title}`}
                      className="aspect-square w-full rounded-md object-cover"
                      height="112"
                      src={response.source.artworkUrl}
                      width="112"
                    />
                  ) : (
                    <div className="flex aspect-square items-center justify-center rounded-md bg-[var(--taupe)] text-4xl text-[var(--cream)]">
                      ♪
                    </div>
                  )}
                  <div className="flex min-w-0 flex-col justify-center">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--pink)] sm:text-xs">Знайдено трек</p>
                    <h2 className="mt-1 break-words text-lg font-black uppercase leading-none text-[var(--cream)] sm:text-2xl">
                      {response.source.title}
                    </h2>
                    <p className="mt-2 text-sm font-bold text-[var(--peach)]">{response.source.artists.join(", ")}</p>
                    {response.source.album ? (
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--muted-foreground)] sm:text-xs">
                        {response.source.album}
                        {response.source.releaseYear ? ` / ${response.source.releaseYear}` : ""}
                      </p>
                    ) : null}
                  </div>
                </div>

                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[var(--cream)] sm:text-xs sm:tracking-[0.18em]">
                  Слухати на платформі
                </p>
                <div className="grid gap-3">
                  {targetProviders.map((provider) => {
                    const match = response.matches.find((candidate) => candidate.provider === provider.id);

                    return match ? (
                      <a
                        className="flex items-center justify-between gap-2 rounded-md border border-[var(--border)] bg-[var(--background)] p-3 text-xs font-bold uppercase text-[var(--cream)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] sm:text-sm"
                        href={match.url}
                        key={provider.id}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <span>{provider.label}</span>
                        <span>{match.linkType === "search" ? "Знайти ↗" : "Відкрити ↗"}</span>
                      </a>
                    ) : (
                      <div
                        className="flex items-center justify-between gap-2 rounded-md border border-[var(--border)] bg-[var(--muted)] p-3 text-xs font-bold uppercase text-[var(--muted-foreground)] sm:text-sm"
                        key={provider.id}
                      >
                        <span>{provider.label}</span>
                        <span>Не знайдено</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              </>
            ) : (
              <>
                <div className="absolute inset-x-0 top-1/2 border-t border-[var(--border)]" />
                <div className="absolute inset-y-0 left-1/2 border-l border-[var(--border)]" />
                <div className="relative w-full max-w-[280px] sm:max-w-[560px]">
                  <MusicLottie />
                </div>
              </>
            )}
          </div>
          <div className="marquee border-t border-[var(--border)] bg-[var(--ink)] py-3 text-xs font-bold uppercase tracking-[0.25em] text-[var(--peach)]">
            <div className="marquee-track">
              <span>play · share · feel · repeat · listen · connect ·&nbsp;</span>
              <span aria-hidden="true">play · share · feel · repeat · listen · connect ·&nbsp;</span>
            </div>
          </section>

          <aside className="hidden lg:block">
            <div className="space-y-6 p-8">
              <section className="rounded-[28px] border bg-[var(--card)] p-5 shadow-[var(--shadow-card)]">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-2xl font-semibold text-[var(--foreground)]">For you</h3>
                  <span className="text-sm text-[var(--accent)]">View all</span>
                </div>
                <div className="space-y-3">
                  {recommendations.map((item, index) => (
                    <div key={item.title} className="flex items-center gap-3">
                      <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${feed[index % feed.length]?.artwork ?? "from-[#333] to-[#111]"}`} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium text-[var(--foreground)]">{item.title}</p>
                        <p className="truncate text-sm text-[var(--muted-foreground)]">{item.artist}</p>
                      </div>
                      <span className="rounded-full border border-[rgba(77,166,255,0.24)] bg-[rgba(77,166,255,0.08)] px-2 py-1 text-xs text-[var(--accent)]">
                        {item.score}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-[28px] border bg-[var(--card)] p-5 shadow-[var(--shadow-card)]">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-2xl font-semibold text-[var(--foreground)]">Friends are listening</h3>
                  <span className="text-sm text-[var(--accent)]">View all</span>
                </div>
                <div className="space-y-4">
                  {["Spencer", "India", "Jonah", "Maya"].map((name, index) => (
                    <div key={name} className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--muted)] text-sm text-[var(--foreground)]">
                        {name.slice(0, 1)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-[var(--foreground)]">{name}</p>
                        <p className="truncate text-sm text-[var(--muted-foreground)]">
                          Listening to {recommendations[index]?.title ?? "Something new"}
                        </p>
                      </div>
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
