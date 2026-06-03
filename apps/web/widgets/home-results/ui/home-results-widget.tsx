import type { MatchResponse } from "@the-check/shared";
import { ProviderMatchList } from "@/entities/track/ui/provider-match-list";
import { SourceTrackCard } from "@/entities/track/ui/source-track-card";
import { MusicLottie } from "@/shared/ui/music-lottie";

type HomeResultsWidgetProps = {
  response: MatchResponse | null;
};

function EmptyResultsState() {
  return (
    <>
      <div className="absolute inset-x-0 top-1/2 border-t border-[var(--border)]" />
      <div className="absolute inset-y-0 left-1/2 border-l border-[var(--border)]" />
      <div className="relative w-full max-w-[280px] sm:max-w-[560px]">
        <MusicLottie />
      </div>
    </>
  );
}

function ResultsMatchCard({ response }: { response: MatchResponse }) {
  return (
    <div className="relative grid w-full max-w-xl gap-4 rounded-xl border border-[var(--border)] bg-[rgb(18_25_25_/_0.84)] p-3 shadow-[0_18px_60px_rgb(0_0_0_/_0.3)] backdrop-blur-sm sm:gap-5 sm:p-5">
      <SourceTrackCard response={response} />

      <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[var(--cream)] sm:text-xs sm:tracking-[0.18em]">
        Слухати на платформі
      </p>

      <ProviderMatchList response={response} />
    </div>
  );
}

export function HomeResultsWidget({ response }: HomeResultsWidgetProps) {
  return (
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

            <ResultsMatchCard response={response} />
          </>
        ) : (
          <EmptyResultsState />
        )}
      </div>

      <div className="marquee border-t border-[var(--border)] bg-[var(--ink)] py-3 text-xs font-bold uppercase tracking-[0.25em] text-[var(--peach)]">
        <div className="marquee-track">
          <span>play · share · feel · repeat · listen · connect ·&nbsp;</span>
          <span aria-hidden="true">play · share · feel · repeat · listen · connect ·&nbsp;</span>
        </div>
      </div>
    </aside>
  );
}
