import type { MatchResponse } from "@the-check/shared";
import { TARGET_PROVIDERS } from "@/features/track-match/config/target-providers";
import styled, { css } from "styled-components";

const List = styled.div`
  display: grid;
  gap: 0.75rem;
`;

const itemBase = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  border: 1px solid var(--border);
  border-radius: 0.375rem;
  padding: 0.75rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;

  @media (min-width: 640px) {
    font-size: 0.875rem;
  }
`;

const MatchLink = styled.a`
  ${itemBase};
  background: var(--background);
  color: var(--cream);
  transition: background 180ms ease, color 180ms ease;

  &:hover {
    background: var(--accent);
    color: var(--accent-foreground);
  }
`;

const MissingItem = styled.div`
  ${itemBase};
  background: var(--muted);
  color: var(--muted-foreground);
`;

type ProviderMatchListProps = {
  response: MatchResponse;
};

export function ProviderMatchList({ response }: ProviderMatchListProps) {
  return (
    <List>
      {TARGET_PROVIDERS.map((provider) => {
        const match = response.matches.find((candidate) => candidate.provider === provider.id);

        return match ? (
          <MatchLink href={match.url} key={provider.id} rel="noreferrer" target="_blank">
            <span>{provider.label}</span>
            <span>{match.linkType === "search" ? "Знайти ↗" : "Відкрити ↗"}</span>
          </MatchLink>
        ) : (
          <MissingItem key={provider.id}>
            <span>{provider.label}</span>
            <span>Не знайдено</span>
          </MissingItem>
        );
      })}
    </List>
  );
}
