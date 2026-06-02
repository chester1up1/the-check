import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PlaceholderPage({ eyebrow, title, description }: PlaceholderPageProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-20 sm:px-8">
      <div className="ripple-layer" />
      <Card className="relative w-full max-w-3xl">
        <CardHeader>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--peach)]">{eyebrow}</p>
          <CardTitle className="text-5xl font-black uppercase tracking-[-0.09em] text-[var(--cream)] sm:text-8xl">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="max-w-lg border-l-2 border-[var(--pink)] pl-4 text-sm leading-relaxed sm:text-lg">
            {description}
          </CardDescription>
        </CardContent>
      </Card>
    </main>
  );
}
