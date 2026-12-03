const WORDS = ["Work", "Connect", "Grow", "Your Space", "Your Growth", "Ambattur, Chennai"];

const Row = ({ hidden }) => (
  <div className="flex shrink-0 items-center" aria-hidden={hidden}>
    {WORDS.map((w, i) => (
      <span key={w} className="flex items-center">
        <span className={`px-8 font-serif text-[44px] leading-none sm:text-7xl lg:text-[96px] ${i % 2 ? "italic text-gold" : "text-outline"}`}>{w}</span>
        <span className="h-3 w-3 rotate-45 bg-gold" />
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <section className="overflow-hidden border-b border-slate-100 bg-white py-10 sm:py-14" aria-label="Work, Connect, Grow" data-testid="editorial-marquee">
    <div className="marquee-track flex w-max">
      <Row />
      <Row hidden />
    </div>
  </section>
);
