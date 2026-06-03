import styled from "styled-components";

const HeroRoot = styled.div`
  padding: 1.75rem 0.75rem;

  @media (min-width: 640px) {
    padding: 3.5rem 1.75rem;
  }

  @media (min-width: 1280px) {
    padding-left: 3rem;
    padding-right: 3rem;
  }
`;

const Eyebrow = styled.p`
  margin: 0 0 1rem;
  display: inline-block;
  border-radius: 0.375rem;
  background: var(--peach);
  padding: 0.5rem 0.75rem;
  color: var(--ink);
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;

  @media (min-width: 640px) {
    margin-bottom: 1.25rem;
    font-size: 0.75rem;
    letter-spacing: 0.22em;
  }
`;

const Title = styled.h1`
  margin: 0;
  max-width: 56rem;
  color: var(--cream);
  font-size: clamp(2.85rem, 13vw, 4.3rem);
  font-weight: 900;
  line-height: 0.86;
  letter-spacing: -0.1em;
  text-transform: uppercase;

  @media (min-width: 640px) {
    font-size: clamp(4.3rem, 10vw, 9.6rem);
    line-height: 0.82;
  }
`;

const Description = styled.p`
  margin: 1.5rem 0 0;
  max-width: 36rem;
  border-left: 2px solid var(--pink);
  padding-left: 0.75rem;
  color: var(--muted-foreground);
  font-size: 0.875rem;
  line-height: 1.4;

  @media (min-width: 640px) {
    margin-top: 2rem;
    padding-left: 1rem;
    font-size: 1.125rem;
  }
`;

export function HomeHero() {
  return (
    <HeroRoot className="hero-copy">
      <Eyebrow>
        Слухай всюди
      </Eyebrow>
      <Title className="hero-title">
        Музика
        <br />
        порятунок
        <br />
        <span className="text-outline">душі</span>
      </Title>
      <Description>
        Встав посилання на трек. Ми знайдемо його на інших платформах, щоб друзі слухали там, де їм зручно.
      </Description>
    </HeroRoot>
  );
}
