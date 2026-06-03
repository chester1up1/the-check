import type { FormEvent } from "react";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

type TrackSearchFormProps = {
  trackUrl: string;
  error: string | null;
  isLoading: boolean;
  onTrackUrlChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
};

export function TrackSearchForm({
  trackUrl,
  error,
  isLoading,
  onTrackUrlChange,
  onSubmit
}: TrackSearchFormProps) {
  return (
    <Card className="mx-auto w-full max-w-xl border-[var(--border)] bg-[var(--card)] shadow-[0_18px_60px_rgb(0_0_0_/_0.18)]">
      <CardHeader>
        <CardTitle className="text-2xl font-black uppercase tracking-[-0.06em] text-[var(--cream)] sm:text-3xl">
          Знайти трек
        </CardTitle>
        <CardDescription className="text-[var(--muted-foreground)]">
          Встав посилання на пісню, щоб знайти її на інших музичних платформах.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4" onSubmit={onSubmit}>
          <div className="grid gap-2">
            <Label className="font-bold uppercase tracking-[0.14em] text-[var(--peach)]" htmlFor="track-url">
              Посилання на трек
            </Label>
            <Input
              className="h-12 rounded-none border-[var(--border)] bg-[var(--background)] text-[var(--cream)] placeholder:text-[var(--muted-foreground)]"
              id="track-url"
              placeholder="spotify.com / music.youtube.com / music.apple.com"
              value={trackUrl}
              onChange={(event) => onTrackUrlChange(event.target.value)}
            />
          </div>

          <Button
            className="h-12 w-full rounded-none bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--peach)]"
            disabled={isLoading || !trackUrl}
            type="submit"
          >
            {isLoading ? "Шукаємо..." : "Знайти"}
          </Button>

          {error ? <p className="text-sm font-medium text-[var(--destructive)]">{error}</p> : null}
        </form>
      </CardContent>
    </Card>
  );
}
