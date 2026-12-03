import { AMENITIES } from "@/data/site";
import { Reveal, SectionHead } from "./Motion";

const AmenityCard = ({ a, i }) => {
  const Icon = a.icon;
  return (
    <Reveal delay={(i % 3) * 0.08} className="h-full">
      <div className="amenity-card group relative h-full overflow-hidden rounded-[22px] border border-slate-200/70 bg-white p-7 sm:p-8" data-testid={`amenity-card-${i}`}>
        <div className="flex items-start justify-between">
          <span className="grid h-14 w-14 place-items-center rounded-2xl border border-gold/40 bg-gold/[0.06] text-gold-deep transition-[background-color,color] duration-300 group-hover:bg-navy group-hover:text-gold">
            <Icon className="h-6 w-6" strokeWidth={1.4} />
          </span>
          <span className="font-serif text-sm italic text-slate-400">/0{i + 1}</span>
        </div>
        <h3 className="mt-8 font-serif text-2xl text-ink">{a.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{a.text}</p>
        <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gold transition-[width] duration-500 group-hover:w-full" />
      </div>
    </Reveal>
  );
};

export const Amenities = () => (
  <section id="amenities" className="bg-mist py-24 lg:py-32" data-testid="amenities-section">
    <div className="container-x">
      <SectionHead eyebrow="Amenities" lines={["Everything You Need", <em key="e" className="text-gold-deep">to Work Better.</em>]}
        text="Enjoy convenient workplace facilities that help make your everyday work experience smooth and comfortable." />
      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AMENITIES.map((a, i) => <AmenityCard key={a.title} a={a} i={i} />)}
      </div>
    </div>
  </section>
);
