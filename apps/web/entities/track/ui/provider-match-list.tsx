import type { MatchResponse } from "@the-check/shared";
import { TARGET_PROVIDERS } from "@/features/track-match/config/target-providers";

type ProviderMatchListProps = {
  response: MatchResponse;
};

export function ProviderMatchList({ response }: ProviderMatchListProps) {
  return (
    <div className="grid gap-3">
      {TARGET_PROVIDERS.map((provider) => {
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
  );
}
