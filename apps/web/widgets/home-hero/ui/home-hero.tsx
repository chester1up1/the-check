export function HomeHero() {
  return (
    <div className="hero-copy px-3 py-7 sm:px-7 sm:py-14 xl:px-12">
      <p className="mb-4 inline-block rounded-md bg-[var(--peach)] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ink)] sm:mb-5 sm:text-xs sm:tracking-[0.22em]">
        Слухай всюди
      </p>
      <h1 className="hero-title max-w-4xl text-[clamp(2.85rem,13vw,4.3rem)] font-black uppercase leading-[0.86] tracking-[-0.1em] text-[var(--cream)] sm:text-[clamp(4.3rem,10vw,9.6rem)] sm:leading-[0.82]">
        Музика
        <br />
        порятунок
        <br />
        <span className="text-outline">душі</span>
      </h1>
      <p className="mt-6 max-w-xl border-l-2 border-[var(--pink)] pl-3 text-sm leading-snug text-[var(--muted-foreground)] sm:mt-8 sm:pl-4 sm:text-lg">
        Встав посилання на трек. Ми знайдемо його на інших платформах, щоб друзі слухали там, де їм зручно.
      </p>
    </div>
  );
}
