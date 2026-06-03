"use client";

import { useTrackMatch } from "@/features/track-match/model/use-track-match";
import { HomeResultsWidget } from "@/widgets/home-results/ui/home-results-widget";
import { HomeSearchWidget } from "@/widgets/home-search/ui/home-search-widget";

export function HomePage() {
  const { trackUrl, response, error, isLoading, setTrackUrl, handleSubmit } = useTrackMatch();

  return (
    <main className="relative min-h-screen overflow-hidden px-2 py-2 sm:px-7 sm:py-7">
      <section className="relative mx-auto grid w-full max-w-[1440px] overflow-hidden border border-[var(--border)] bg-[var(--background)] lg:h-[calc(100vh-3.5rem)] lg:grid-cols-[1.1fr_0.9fr]">
        <HomeSearchWidget
          error={error}
          isLoading={isLoading}
          onSubmit={handleSubmit}
          onTrackUrlChange={setTrackUrl}
          trackUrl={trackUrl}
        />
        <HomeResultsWidget response={response} />
      </section>
    </main>
  );
}
