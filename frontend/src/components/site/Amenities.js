import { AMENITIES } from "../../data/site";
import { Reveal, SectionHead } from "./Reveal";

export const Amenities = () => (
  <section id="amenities" className="bg-white py-24 sm:py-32" data-testid="amenities-section">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <SectionHead align="center" eyebrow="Amenities" title="Everything You Need to Work Better." desc="Enjoy convenient workplace facilities that help make your everyday work experience smooth and comfortable." />
      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AMENITIES.map(({ icon: Icon, title, desc }, i) => (
          <Reveal key={title} delay={(i % 3) * 0.08} className="h-full">
            <div className="amenity-card group relative h-full overflow-hidden rounded-2xl bg-[#F5F5F5] p-8 transition-[transform,box-shadow,background-color] duration-500 hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_24px_50px_-24px_rgba(16,27,53,0.35)]" data-testid={`amenity-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
              <span className="grid h-14 w-14 place-items-center rounded-xl border border-gold/50 text-gold-deep transition-[background-color,color] duration-500 group-hover:bg-navy group-hover:text-gold">
                <Icon size={24} strokeWidth={1.4} />
              </span>
              <h3 className="mt-7 font-display text-xl font-semibold text-navy">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{desc}</p>
              <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gold transition-[width] duration-700 group-hover:w-full" />
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
