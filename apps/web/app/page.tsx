"use client";

import { Activity, ArrowRight, ArrowUpRight, AudioLines, Gauge, Layers3, Orbit, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThreeHeroScene } from "@/components/three-hero-scene";
import type { MatchCandidate, MatchResponse } from "@the-check/shared";
import { startTransition, type FormEvent, useMemo, useState } from "react";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";

const targetProviders = [
  { id: "apple-music", label: "Apple Music" },
  { id: "spotify", label: "Spotify" },
  { id: "youtube-music", label: "YouTube Music" },
  { id: "deezer", label: "Deezer" }
] as const;

const matchSteps = [
  { title: "Parse source URL", hint: "Recognize the provider and canonical route." },
  { title: "Resolve metadata", hint: "Collect title, artists, artwork, and timing." },
  { title: "Rank candidates", hint: "Compare confidence across every target network." }
];

const productStats = [
  { label: "Providers online", value: "04", hint: "Spotify, Apple, YouTube, Deezer" },
  { label: "Route latency", value: "< 2s", hint: "Fast enough for paste-to-result flow" },
  { label: "Confidence mode", value: "Live", hint: "Weighted metadata scoring" }
];

function confidenceLabel(confidence: number) {
  if (confidence >= 0.9) {
    return "High confidence";
  }

  if (confidence >= 0.72) {
    return "Strong signal";
  }

  if (confidence >= 0.55) {
    return "Needs review";
  }

  return "Low certainty";
}

function formatConfidence(confidence: number) {
  return `${Math.round(confidence * 100)}%`;
}

function normalizeProviders(matches: MatchCandidate[]) {
  return targetProviders.map((provider) => ({
    ...provider,
    match: matches.find((candidate) => candidate.provider === provider.id) ?? null
  }));
}

export default function HomePage() {
  const [trackUrl, setTrackUrl] = useState("");
  const [response, setResponse] = useState<MatchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const providers = useMemo(() => normalizeProviders(response?.matches ?? []), [response]);
  const bestMatch = useMemo(
    () => response?.matches.reduce<MatchCandidate | null>((best, current) => (best && best.confidence >= current.confidence ? best : current), null) ?? null,
    [response]
  );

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
        throw new Error(body?.message ?? "Track lookup failed. Try a direct music link.");
      }

      const payload = (await result.json()) as MatchResponse;
      startTransition(() => {
        setResponse(payload);
        setError(null);
      });
    } catch (caughtError) {
      startTransition(() => {
        setResponse(null);
        setError(caughtError instanceof Error ? caughtError.message : "Something went wrong during lookup.");
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="app-shell">
      <div className="page-frame space-y-5">
        <section className="section-band reveal-up">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Neo signal routing</span>
              <h1 className="hero-title">
                <span className="hero-gradient-text">Link once.</span>
                <br />
                <span>Play anywhere.</span>
              </h1>
              <p className="hero-subcopy">
                The Check turns one music URL into a clean, cross-platform route map so your friends can jump to the same track on the
                service they already use.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a className="neon-chip" href="#lookup-console">
                  <Sparkles size={15} />
                  Start lookup
                </a>
                <span className="neon-chip">
                  <Activity size={15} />
                  Confidence-ranked matching
                </span>
              </div>

              <div className="data-grid data-grid--three mt-8">
                {productStats.map((stat, index) => (
                  <Card className={`metric-tile reveal-up delay-${Math.min(index + 1, 3)}`} key={stat.label}>
                    <CardHeader className="px-0">
                      <p className="metric-tile__label">{stat.label}</p>
                    </CardHeader>
                    <CardContent className="px-0">
                      <p className="metric-tile__value">{stat.value}</p>
                      <p className="metric-tile__hint">{stat.hint}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="hero-stage reveal-up delay-1">
              <ThreeHeroScene />
              <div className="floating-badge floating-badge--top">
                <Orbit size={16} className="text-violet-200" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-white">Live topology</div>
                  <div className="text-xs text-[var(--muted-foreground)]">Adaptive depth / mobile-safe motion</div>
                </div>
              </div>
              <div className="floating-badge floating-badge--middle">
                <Gauge size={16} className="text-cyan-200" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-white">Match engine</div>
                  <div className="text-xs text-[var(--muted-foreground)]">Provider-agnostic scoring</div>
                </div>
              </div>
              <div className="floating-badge floating-badge--bottom">
                <AudioLines size={16} className="text-pink-300" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-white">Signal field</div>
                  <div className="text-xs text-[var(--muted-foreground)]">Neo-digital decorative layer</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="lookup-console" className="section-band reveal-up delay-1">
          <div className="grid gap-5 p-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:p-8">
            <Card className="p-0">
              <CardHeader className="border-b border-white/8 pb-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="metric-tile__label">Route finder</p>
                    <CardTitle className="mt-3 text-3xl font-black text-white">Paste your source link</CardTitle>
                  </div>
                  <Layers3 size={18} className="text-violet-200" />
                </div>
                <CardDescription className="max-w-md text-base leading-7">
                  Keep the business flow exactly the same: one URL in, ranked target links out, wrapped in a clearer premium interface.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="space-y-2">
                    <Label className="metric-tile__label text-white" htmlFor="track-url">
                      Source track URL
                    </Label>
                    <Input
                      id="track-url"
                      placeholder="spotify.com / music.youtube.com / music.apple.com"
                      value={trackUrl}
                      onChange={(event) => setTrackUrl(event.target.value)}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button disabled={isLoading || !trackUrl} size="lg" type="submit">
                      {isLoading ? "Routing signal..." : "Find matching links"}
                      <ArrowRight size={16} />
                    </Button>
                    <Button asChild size="lg" variant="outline">
                      <a href="#result-grid">Jump to output</a>
                    </Button>
                  </div>

                  {error ? <p className="text-sm font-medium text-[var(--destructive)]">{error}</p> : null}
                </form>

                <div className="progress-rail">
                  {matchSteps.map((step, index) => {
                    const complete = response ? index < 3 : false;
                    const active = isLoading ? index === 1 : !response && index === 0;

                    return (
                      <div className={`progress-step ${complete ? "is-complete" : ""} ${active ? "is-active" : ""}`} key={step.title}>
                        <div className="progress-step__dot" />
                        <div>
                          <p className="font-semibold text-white">{step.title}</p>
                          <p className="text-sm text-[var(--muted-foreground)]">{step.hint}</p>
                        </div>
                        <span className="metric-tile__label">{complete ? "Ready" : active ? "Live" : "Queued"}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card id="result-grid" className="p-0">
              <CardHeader className="border-b border-white/8 pb-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="metric-tile__label">Output matrix</p>
                    <CardTitle className="mt-3 text-3xl font-black text-white">
                      {response ? "Cross-platform results" : "Results will land here"}
                    </CardTitle>
                  </div>
                  <Gauge size={18} className="text-cyan-200" />
                </div>
                <CardDescription className="max-w-xl text-base leading-7">
                  Confidence scores, direct opens, fallback searches, and source metadata all stay visible without visual clutter.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-5 pt-6">
                {response ? (
                  <>
                    <div className="grid gap-4 rounded-[22px] border border-white/8 bg-white/4 p-4 md:grid-cols-[124px_1fr]">
                      {response.source.artworkUrl ? (
                        <img
                          alt={`Artwork for ${response.source.title}`}
                          className="aspect-square h-[124px] w-[124px] rounded-[20px] object-cover shadow-[0_18px_40px_rgba(0,0,0,0.25)]"
                          height={124}
                          src={response.source.artworkUrl}
                          width={124}
                        />
                      ) : (
                        <div className="flex aspect-square h-[124px] w-[124px] items-center justify-center rounded-[20px] bg-[linear-gradient(135deg,rgba(127,123,255,0.5),rgba(255,77,184,0.4))] text-4xl">
                          <AudioLines size={38} />
                        </div>
                      )}

                      <div className="min-w-0">
                        <div className="flex flex-wrap gap-2">
                          <span className="neon-chip">Source detected</span>
                          <span className="neon-chip">{response.source.provider}</span>
                        </div>
                        <h2 className="mt-4 text-3xl font-black text-white">{response.source.title}</h2>
                        <p className="mt-2 text-lg text-[#dbe2ff]">{response.source.artists.join(", ")}</p>
                        <p className="mt-3 text-sm text-[var(--muted-foreground)]">
                          {[response.source.album, response.source.releaseYear].filter(Boolean).join(" / ") || "Album metadata unavailable"}
                        </p>

                        <div className="mt-5 data-grid data-grid--two">
                          <div className="rounded-[18px] border border-white/8 bg-white/4 p-4">
                            <p className="metric-tile__label">Best route</p>
                            <p className="mt-3 text-xl font-bold text-white">{bestMatch ? bestMatch.provider : "Pending"}</p>
                            <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                              {bestMatch ? confidenceLabel(bestMatch.confidence) : "No candidate available yet"}
                            </p>
                          </div>
                          <div className="rounded-[18px] border border-white/8 bg-white/4 p-4">
                            <p className="metric-tile__label">Confidence threshold</p>
                            <p className="mt-3 text-xl font-bold text-white">{formatConfidence(response.confidenceThreshold)}</p>
                            <p className="mt-2 text-sm text-[var(--muted-foreground)]">Everything below this line is visually de-emphasized.</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-4">
                      {providers.map((provider) => (
                        <div className="rounded-[22px] border border-white/8 bg-white/4 p-4" key={provider.id}>
                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                              <p className="metric-tile__label">{provider.label}</p>
                              <p className="mt-2 text-lg font-bold text-white">
                                {provider.match ? provider.match.title : "No route confirmed"}
                              </p>
                              <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                                {provider.match ? provider.match.artists.join(", ") : "The engine could not find a reliable mapping for this provider."}
                              </p>
                            </div>

                            {provider.match ? (
                              <Button asChild variant="outline">
                                <a href={provider.match.url} rel="noreferrer" target="_blank">
                                  {provider.match.linkType === "search" ? "Open search" : "Open track"}
                                  <ArrowUpRight size={16} />
                                </a>
                              </Button>
                            ) : (
                              <span className="neon-chip">Unavailable</span>
                            )}
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-3">
                            <span className="text-sm text-[#e9edff]">
                              {provider.match ? confidenceLabel(provider.match.confidence) : "No confidence score"}
                            </span>
                            <span className="metric-tile__label">{provider.match ? formatConfidence(provider.match.confidence) : "--"}</span>
                          </div>
                          <div className="provider-bar mt-2">
                            <span style={{ width: `${(provider.match?.confidence ?? 0) * 100}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="grid gap-4">
                    <div className="hero-stage min-h-[260px]">
                      <ThreeHeroScene />
                      <div className="floating-badge floating-badge--top">
                        <Sparkles size={16} className="text-pink-300" />
                        <div>
                          <div className="text-xs font-bold uppercase tracking-[0.2em] text-white">Waiting for input</div>
                          <div className="text-xs text-[var(--muted-foreground)]">Paste any supported music link.</div>
                        </div>
                      </div>
                    </div>

                    <div className="data-grid data-grid--two">
                      <div className="rounded-[22px] border border-white/8 bg-white/4 p-5">
                        <p className="metric-tile__label">What you get</p>
                        <p className="mt-3 text-xl font-bold text-white">A cleaner route map</p>
                        <p className="mt-2 text-sm leading-7 text-[var(--muted-foreground)]">
                          Source metadata, target providers, and confidence cues are grouped into one readable surface.
                        </p>
                      </div>
                      <div className="rounded-[22px] border border-white/8 bg-white/4 p-5">
                        <p className="metric-tile__label">Why it feels faster</p>
                        <p className="mt-3 text-xl font-bold text-white">Less visual friction</p>
                        <p className="mt-2 text-sm leading-7 text-[var(--muted-foreground)]">
                          Big hierarchy, high contrast, and restrained motion keep attention on the routing result itself.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </main>
  );
}
