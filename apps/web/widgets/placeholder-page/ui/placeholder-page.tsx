import styled from "styled-components";

const PageRoot = styled.main`
  position: relative;
  display: flex;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 5rem 1rem;

  @media (min-width: 640px) {
    padding-inline: 2rem;
  }
`;

const Card = styled.section`
  position: relative;
  width: 100%;
  max-width: 48rem;
  border: 1px solid var(--border);
  background: var(--card);
  box-shadow: 0 18px 60px rgb(0 0 0 / 18%);
`;

const CardHeader = styled.header`
  display: grid;
  gap: 0.375rem;
  padding: 1.5rem;
`;

const Eyebrow = styled.p`
  margin: 0;
  color: var(--peach);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
`;

const Title = styled.h1`
  margin: 0;
  color: var(--cream);
  font-size: 3rem;
  font-weight: 900;
  letter-spacing: -0.09em;
  text-transform: uppercase;

  @media (min-width: 640px) {
    font-size: 5rem;
  }
`;

const CardContent = styled.div`
  padding: 0 1.5rem 1.5rem;
`;

const Description = styled.p`
  margin: 0;
  max-width: 34rem;
  border-left: 2px solid var(--pink);
  padding-left: 1rem;
  color: var(--muted-foreground);
  font-size: 0.875rem;
  line-height: 1.7;

  @media (min-width: 640px) {
    font-size: 1.125rem;
  }
`;

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PlaceholderPage({ eyebrow, title, description }: PlaceholderPageProps) {
  return (
    <PageRoot>
      <Card>
        <CardHeader>
          <Eyebrow>{eyebrow}</Eyebrow>
          <Title>{title}</Title>
        </CardHeader>
        <CardContent>
          <Description>{description}</Description>
        </CardContent>
      </Card>
    </PageRoot>
  );
}
