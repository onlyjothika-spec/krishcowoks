import { MARQUEE } from "../../data/site";

const Row = ({ hidden }) => (
  <div className="flex shrink-0 items-center" aria-hidden={hidden}>
    {MARQUEE.map((t) => (
      <span key={t} className="flex items-center">
        <span className="px-8 font-display italic text-3xl sm:text-5xl text-white/90 whitespace-nowrap">{t}</span>
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold" aria-hidden="true"><path fill="currentColor" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" /></svg>
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <section className="overflow-hidden bg-navy py-8 sm:py-10 border-y border-gold/25" aria-label="Krish CoWorks workspace options" data-testid="editorial-marquee">
    <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
      <Row />
      <Row hidden />
    </div>
  </section>
);
