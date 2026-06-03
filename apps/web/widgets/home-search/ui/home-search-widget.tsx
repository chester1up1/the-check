import type { FormEvent } from "react";
import { TrackSearchForm } from "@/features/track-match/ui/track-search-form";
import { HomeHero } from "@/widgets/home-hero/ui/home-hero";
import styled from "styled-components";

const WidgetRoot = styled.div`
  display: grid;
  min-height: 0;
  min-width: 0;
  grid-template-rows: auto minmax(0, 1fr) auto;
  border-bottom: 1px solid var(--border);

  @media (min-width: 1024px) {
    border-bottom: 0;
    border-right: 1px solid var(--border);
  }
`;

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  border-bottom: 1px solid var(--border);
  padding: 0.75rem;
  color: var(--muted-foreground);
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;

  @media (min-width: 640px) {
    padding: 0.75rem 1.75rem;
    font-size: 0.75rem;
    letter-spacing: 0.24em;
  }
`;

const Counter = styled.span`
  flex-shrink: 0;
  background: var(--peach);
  padding: 0.25rem 0.5rem;
  color: var(--ink);
`;

const SearchPanel = styled.div`
  border-top: 1px solid var(--border);
  padding: 0.75rem;

  @media (min-width: 640px) {
    padding: 1.75rem;
  }
`;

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
    <WidgetRoot>
      <Header>
        <span>Музичний обмінник</span>
        <Counter>01 / 2026</Counter>
      </Header>

      <HomeHero />

      <SearchPanel className="search-panel">
        <TrackSearchForm
          error={error}
          isLoading={isLoading}
          onSubmit={onSubmit}
          onTrackUrlChange={onTrackUrlChange}
          trackUrl={trackUrl}
        />
      </SearchPanel>
    </WidgetRoot>
  );
}
