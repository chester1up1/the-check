import type { MatchResponse } from "@the-check/shared";

type SourceTrackCardProps = {
  response: MatchResponse;
};

export function SourceTrackCard({ response }: SourceTrackCardProps) {
  return (
    <div className="grid grid-cols-[84px_1fr] gap-3 rounded-md border border-[var(--border)] bg-[var(--muted)] p-2 sm:grid-cols-[112px_1fr] sm:gap-4 sm:p-3">
      {response.source.artworkUrl ? (
        <img
          alt={`Обкладинка ${response.source.title}`}
          className="aspect-square h-[84px] w-[84px] rounded-md object-cover sm:h-[112px] sm:w-[112px]"
          height={112}
          src={response.source.artworkUrl}
          width={112}
        />
      ) : (
        <div className="flex aspect-square items-center justify-center rounded-md bg-[var(--taupe)] text-4xl text-[var(--cream)]">♪</div>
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
  );
}
