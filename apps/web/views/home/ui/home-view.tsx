"use client";

import styled from "styled-components";
import { useTrackMatch } from "@/features/track-match/model/use-track-match";
import { HomeResultsWidget } from "@/widgets/home-results/ui/home-results-widget";
import { HomeSearchWidget } from "@/widgets/home-search/ui/home-search-widget";

const PageRoot = styled.main`
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  padding: 0.5rem;

  @media (min-width: 640px) {
    padding: 1.75rem;
  }
`;

const SplitLayout = styled.section`
  position: relative;
  margin: 0 auto;
  display: grid;
  width: 100%;
  max-width: 1440px;
  overflow: hidden;
  border: 1px solid var(--border);
  background: var(--background);

  @media (min-width: 1024px) {
    height: calc(100vh - 3.5rem);
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  }
`;

export function HomeView() {
  const { trackUrl, response, error, isLoading, setTrackUrl, handleSubmit } = useTrackMatch();

  return (
    <PageRoot>
      <SplitLayout>
        <HomeSearchWidget
          error={error}
          isLoading={isLoading}
          onSubmit={handleSubmit}
          onTrackUrlChange={setTrackUrl}
          trackUrl={trackUrl}
        />
        <HomeResultsWidget response={response} />
      </SplitLayout>
    </PageRoot>
  );
}
