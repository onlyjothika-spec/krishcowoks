import { Expand } from "lucide-react";
import { GALLERY_SPANS } from "@/data/site";
import { Reveal, SectionHead } from "./Motion";

export const Gallery = ({ items, onOpen }) => (
  <section id="gallery" className="bg-white py-24 lg:py-32" data-testid="gallery-section">
    <div className="container-x">
      <SectionHead eyebrow="Gallery" lines={["Take a Look Around", <em key="e" className="text-gold-deep">Your Next Workspace.</em>]}
        text="Explore the interiors and spaces at Krish CoWorks and discover an environment designed for comfortable and productive working." />
      <div className="mt-16 grid grid-flow-dense auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 lg:auto-rows-[260px] lg:grid-cols-4">
        {items.map((g, i) => (
          <Reveal key={g.src} delay={(i % 4) * 0.07} className={`${GALLERY_SPANS[i % GALLERY_SPANS.length]} h-full`}>
            <button onClick={() => onOpen(i)} data-testid={`gallery-item-${i}`} aria-label={`Enlarge ${g.title} photo`}
              className="group relative block h-full w-full overflow-hidden rounded-[20px] bg-slate-100 text-left">
              <img src={g.src} alt={`${g.title} at Krish CoWorks`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
              <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(16,27,53,0.85))] opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <span>
                  <span className="block font-nav text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">{String(i + 1).padStart(2, "0")}</span>
                  <span className="block font-serif text-lg text-white sm:text-2xl">{g.title}</span>
                </span>
                <span className="grid h-10 w-10 shrink-0 scale-75 place-items-center rounded-full bg-gold text-navy opacity-0 transition-[opacity,transform] duration-300 group-hover:scale-100 group-hover:opacity-100"><Expand className="h-4 w-4" /></span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
