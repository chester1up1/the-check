import { Activity, ArrowUpRight, Layers3, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PlaceholderPage({ eyebrow, title, description }: PlaceholderPageProps) {
  return (
    <main className="app-shell">
      <div className="page-frame">
        <section className="section-band reveal-up">
          <div className="placeholder-grid">
            <div className="space-y-6">
              <span className="eyebrow">{eyebrow}</span>
              <div>
                <h1 className="hero-title max-w-3xl text-[clamp(3rem,9vw,6.4rem)]">
                  <span className="hero-gradient-text">{title}</span>
                </h1>
                <p className="hero-subcopy max-w-2xl">{description}</p>
              </div>

              <div className="data-grid data-grid--three">
                <Card className="metric-tile">
                  <CardHeader className="px-0">
                    <div className="flex items-center justify-between">
                      <p className="metric-tile__label">Network nodes</p>
                      <Activity size={18} className="text-cyan-200" />
                    </div>
                  </CardHeader>
                  <CardContent className="px-0">
                    <p className="metric-tile__value">128</p>
                    <p className="metric-tile__hint">Signals ready for the next social layer.</p>
                  </CardContent>
                </Card>

                <Card className="metric-tile">
                  <CardHeader className="px-0">
                    <div className="flex items-center justify-between">
                      <p className="metric-tile__label">Shared momentum</p>
                      <Users size={18} className="text-pink-300" />
                    </div>
                  </CardHeader>
                  <CardContent className="px-0">
                    <p className="metric-tile__value">24.6k</p>
                    <p className="metric-tile__hint">Room for playlists, people, and social discovery.</p>
                  </CardContent>
                </Card>

                <Card className="metric-tile">
                  <CardHeader className="px-0">
                    <div className="flex items-center justify-between">
                      <p className="metric-tile__label">Expansion</p>
                      <ArrowUpRight size={18} className="text-violet-200" />
                    </div>
                  </CardHeader>
                  <CardContent className="px-0">
                    <p className="metric-tile__value">Beta</p>
                    <p className="metric-tile__hint">This surface is styled and waiting for product logic.</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <Card className="h-full p-0">
              <CardHeader className="border-b border-white/8 pb-6">
                <p className="metric-tile__label">Interface preview</p>
                <CardTitle className="text-3xl font-black text-white">Future module shell</CardTitle>
                <CardDescription className="max-w-md text-base leading-7">
                  The visual system is now ready for richer product surfaces without changing the app architecture underneath.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 pt-6">
                <div className="progress-step is-complete">
                  <div className="progress-step__dot" />
                  <div>
                    <p className="font-semibold text-white">Readable premium layout</p>
                    <p className="text-sm text-[var(--muted-foreground)]">Large type, contrast-first panels, and motion restraint.</p>
                  </div>
                  <Layers3 size={16} className="text-violet-200" />
                </div>
                <div className="progress-step is-active">
                  <div className="progress-step__dot" />
                  <div>
                    <p className="font-semibold text-white">Gamified signal language</p>
                    <p className="text-sm text-[var(--muted-foreground)]">Metrics, states, routing depth, and visible system feedback.</p>
                  </div>
                  <Activity size={16} className="text-cyan-200" />
                </div>
                <div className="progress-step">
                  <div className="progress-step__dot" />
                  <div>
                    <p className="font-semibold text-white">Next feature slot</p>
                    <p className="text-sm text-[var(--muted-foreground)]">This page can now accept real data without needing another visual rewrite.</p>
                  </div>
                  <ArrowUpRight size={16} className="text-pink-300" />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </main>
  );
}
