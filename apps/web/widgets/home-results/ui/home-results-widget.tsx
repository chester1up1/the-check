import type { MatchResponse } from "@the-check/shared";
import { ProviderMatchList } from "@/entities/track/ui/provider-match-list";
import { SourceTrackCard } from "@/entities/track/ui/source-track-card";
import { MusicLottie } from "@/shared/ui/music-lottie";
import styled from "styled-components";

const WidgetRoot = styled.aside`
  position: relative;
  display: flex;
  min-height: 330px;
  min-width: 0;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  background: var(--taupe);
  color: var(--cream);

  @media (min-width: 640px) {
    min-height: 460px;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--border);
  padding: 0.75rem;
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;

  @media (min-width: 640px) {
    padding: 0.75rem 1.75rem;
    font-size: 0.75rem;
    letter-spacing: 0.24em;
  }
`;

const Body = styled.div`
  position: relative;
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;

  @media (min-width: 640px) {
    padding: 1.5rem;
  }
`;

const EmptyHorizontalLine = styled.div`
  position: absolute;
  inset-inline: 0;
  top: 50%;
  border-top: 1px solid var(--border);
`;

const EmptyVerticalLine = styled.div`
  position: absolute;
  inset-block: 0;
  left: 50%;
  border-left: 1px solid var(--border);
`;

const EmptyAnimationWrap = styled.div`
  position: relative;
  width: 100%;
  max-width: 280px;

  @media (min-width: 640px) {
    max-width: 560px;
  }
`;

const FloatingAnimation = styled.div`
  pointer-events: none;
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.4;
`;

const FloatingAnimationInner = styled.div`
  width: 150%;
  max-width: 520px;

  @media (min-width: 640px) {
    max-width: 760px;
  }
`;

const MatchCard = styled.div`
  position: relative;
  display: grid;
  width: 100%;
  max-width: 36rem;
  gap: 1rem;
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  background: rgb(18 25 25 / 84%);
  padding: 0.75rem;
  box-shadow: 0 18px 60px rgb(0 0 0 / 30%);
  backdrop-filter: blur(14px);

  @media (min-width: 640px) {
    gap: 1.25rem;
    padding: 1.25rem;
  }
`;

const MatchLabel = styled.p`
  margin: 0;
  color: var(--cream);
  font-size: 0.625rem;
  font-weight: 900;
  letter-spacing: 0.16em;
  text-transform: uppercase;

  @media (min-width: 640px) {
    font-size: 0.75rem;
    letter-spacing: 0.18em;
  }
`;

const MarqueeBar = styled.div`
  border-top: 1px solid var(--border);
  background: var(--ink);
  padding: 0.75rem 0;
  color: var(--peach);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.25em;
  text-transform: uppercase;
`;

type HomeResultsWidgetProps = {
  response: MatchResponse | null;
};

function EmptyResultsState() {
  return (
    <>
      <EmptyHorizontalLine />
      <EmptyVerticalLine />
      <EmptyAnimationWrap>
        <MusicLottie />
      </EmptyAnimationWrap>
    </>
  );
}

function ResultsMatchCard({ response }: { response: MatchResponse }) {
  return (
    <MatchCard>
      <SourceTrackCard response={response} />

      <MatchLabel>Слухати на платформі</MatchLabel>

      <ProviderMatchList response={response} />
    </MatchCard>
  );
}

export function HomeResultsWidget({ response }: HomeResultsWidgetProps) {
  return (
    <WidgetRoot>
      <Header>
        <span>{response ? "Знайдений трек" : "Звукова хвиля"}</span>
        <span>∞</span>
      </Header>

      <Body>
        {response ? (
          <>
            <FloatingAnimation>
              <FloatingAnimationInner>
                <MusicLottie />
              </FloatingAnimationInner>
            </FloatingAnimation>

            <ResultsMatchCard response={response} />
          </>
        ) : (
            <EmptyResultsState />
          )}
      </Body>

      <MarqueeBar className="marquee">
        <div className="marquee-track">
          <span>play · share · feel · repeat · listen · connect ·&nbsp;</span>
          <span aria-hidden="true">play · share · feel · repeat · listen · connect ·&nbsp;</span>
        </div>
      </MarqueeBar>
    </WidgetRoot>
  );
}
