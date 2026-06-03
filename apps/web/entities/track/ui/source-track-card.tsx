import type { MatchResponse } from "@the-check/shared";
import styled from "styled-components";

const Card = styled.div`
  display: grid;
  grid-template-columns: 84px minmax(0, 1fr);
  gap: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 0.375rem;
  background: var(--muted);
  padding: 0.5rem;

  @media (min-width: 640px) {
    grid-template-columns: 112px minmax(0, 1fr);
    gap: 1rem;
    padding: 0.75rem;
  }
`;

const Artwork = styled.img`
  aspect-ratio: 1;
  height: 84px;
  width: 84px;
  border-radius: 0.375rem;
  object-fit: cover;

  @media (min-width: 640px) {
    height: 112px;
    width: 112px;
  }
`;

const ArtworkPlaceholder = styled.div`
  display: flex;
  aspect-ratio: 1;
  align-items: center;
  justify-content: center;
  border-radius: 0.375rem;
  background: var(--taupe);
  color: var(--cream);
  font-size: 2.25rem;
`;

const Meta = styled.div`
  display: flex;
  min-width: 0;
  flex-direction: column;
  justify-content: center;
`;

const Eyebrow = styled.p`
  margin: 0;
  color: var(--pink);
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;

  @media (min-width: 640px) {
    font-size: 0.75rem;
  }
`;

const Title = styled.h2`
  margin: 0.25rem 0 0;
  word-break: break-word;
  color: var(--cream);
  font-size: 1.125rem;
  font-weight: 900;
  line-height: 1;
  text-transform: uppercase;

  @media (min-width: 640px) {
    font-size: 1.5rem;
  }
`;

const Artists = styled.p`
  margin: 0.5rem 0 0;
  color: var(--peach);
  font-size: 0.875rem;
  font-weight: 700;
`;

const Album = styled.p`
  margin: 0.25rem 0 0;
  color: var(--muted-foreground);
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;

  @media (min-width: 640px) {
    font-size: 0.75rem;
  }
`;

type SourceTrackCardProps = {
  response: MatchResponse;
};

export function SourceTrackCard({ response }: SourceTrackCardProps) {
  return (
    <Card>
      {response.source.artworkUrl ? (
        <Artwork
          alt={`Обкладинка ${response.source.title}`}
          height={112}
          src={response.source.artworkUrl}
          width={112}
        />
      ) : (
        <ArtworkPlaceholder>♪</ArtworkPlaceholder>
      )}

      <Meta>
        <Eyebrow>Знайдено трек</Eyebrow>
        <Title>{response.source.title}</Title>
        <Artists>{response.source.artists.join(", ")}</Artists>
        {response.source.album ? (
          <Album>
            {response.source.album}
            {response.source.releaseYear ? ` / ${response.source.releaseYear}` : ""}
          </Album>
        ) : null}
      </Meta>
    </Card>
  );
}
