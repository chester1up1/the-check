import type { FormEvent } from "react";
import styled from "styled-components";

const Card = styled.div`
  margin: 0 auto;
  width: 100%;
  max-width: 36rem;
  border: 1px solid var(--border);
  background: var(--card);
  box-shadow: 0 18px 60px rgb(0 0 0 / 18%);
`;

const CardHeader = styled.div`
  display: grid;
  gap: 0.375rem;
  padding: 1.5rem;
`;

const CardTitle = styled.h2`
  margin: 0;
  color: var(--cream);
  font-size: 2rem;
  font-weight: 900;
  letter-spacing: -0.06em;
  text-transform: uppercase;
`;

const CardDescription = styled.p`
  margin: 0;
  color: var(--muted-foreground);
  font-size: 0.95rem;
  line-height: 1.5;
`;

const CardContent = styled.div`
  padding: 0 1.5rem 1.5rem;
`;

const Form = styled.form`
  display: grid;
  gap: 1rem;
`;

const Fieldset = styled.div`
  display: grid;
  gap: 0.5rem;
`;

const Label = styled.label`
  color: var(--peach);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const Input = styled.input`
  height: 3rem;
  width: 100%;
  border: 1px solid var(--border);
  border-radius: 0;
  background: var(--background);
  padding: 0 0.875rem;
  color: var(--cream);
  font-size: 1rem;
  outline: none;
  transition: border-color 180ms ease, box-shadow 180ms ease;

  &::placeholder {
    color: var(--muted-foreground);
  }

  &:focus-visible {
    border-color: var(--ring);
    box-shadow: 0 0 0 3px rgb(237 49 124 / 20%);
  }
`;

const SubmitButton = styled.button`
  height: 3rem;
  width: 100%;
  border: 0;
  border-radius: 0;
  background: var(--primary);
  color: var(--primary-foreground);
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 700;
  transition: background 180ms ease, opacity 180ms ease;

  &:hover:not(:disabled) {
    background: var(--peach);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

const ErrorMessage = styled.p`
  margin: 0;
  color: var(--destructive);
  font-size: 0.875rem;
  font-weight: 600;
`;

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
    <Card>
      <CardHeader>
        <CardTitle>Знайти трек</CardTitle>
        <CardDescription>Встав посилання на пісню, щоб знайти її на інших музичних платформах.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form onSubmit={onSubmit}>
          <Fieldset>
            <Label htmlFor="track-url">Посилання на трек</Label>
            <Input
              id="track-url"
              placeholder="spotify.com / music.youtube.com / music.apple.com"
              value={trackUrl}
              onChange={(event) => onTrackUrlChange(event.target.value)}
            />
          </Fieldset>

          <SubmitButton disabled={isLoading || !trackUrl} type="submit">
            {isLoading ? "Шукаємо..." : "Знайти"}
          </SubmitButton>

          {error ? <ErrorMessage>{error}</ErrorMessage> : null}
        </Form>
      </CardContent>
    </Card>
  );
}
