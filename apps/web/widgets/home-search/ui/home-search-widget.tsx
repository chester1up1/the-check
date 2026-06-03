import type { FormEvent } from "react";
import { TrackSearchForm } from "@/features/track-match/ui/track-search-form";
import { HomeHero } from "@/widgets/home-hero/ui/home-hero";

type HomeSearchWidgetProps = {
  trackUrl: string;
  error: string | null;
  isLoading: boolean;
  onTrackUrlChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
};

export function HomeSearchWidget({
  trackUrl,
  error,
  isLoading,
  onTrackUrlChange,
  onSubmit
}: HomeSearchWidgetProps) {
  return (
    <div className="grid min-h-0 min-w-0 grid-rows-[auto_minmax(0,1fr)_auto] border-b border-[var(--border)] lg:border-r lg:border-b-0">
      <header className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-3 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--muted-foreground)] sm:px-7 sm:text-xs sm:tracking-[0.24em]">
        <span>Музичний обмінник</span>
        <span className="shrink-0 bg-[var(--peach)] px-2 py-1 text-[var(--ink)]">01 / 2026</span>
      </header>

      <HomeHero />

      <div className="search-panel border-t border-[var(--border)] p-3 sm:p-7">
        <TrackSearchForm
          error={error}
          isLoading={isLoading}
          onSubmit={onSubmit}
          onTrackUrlChange={onTrackUrlChange}
          trackUrl={trackUrl}
        />
      </div>
    </div>
  );
}
