import { ArrowUpRight, Check } from "lucide-react";
import { WORKSPACES } from "../../data/site";
import { Reveal, SectionHead } from "./Reveal";

const WorkspaceCard = ({ w, i, onSelect }) => (
  <Reveal delay={(i % 3) * 0.1} className="h-full">
    <article className="ws-card group flex h-full flex-col overflow-hidden rounded-2xl bg-white border border-navy/[0.07] shadow-[0_2px_30px_-12px_rgba(16,27,53,0.18)]" data-testid={`workspace-card-${w.id}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={w.img} alt={`${w.title} at Krish CoWorks`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-navy">0{i + 1}</span>
        <div className="absolute inset-0 bg-navy/0 transition-colors duration-500 group-hover:bg-navy/20" />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-2xl font-semibold text-navy">{w.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{w.desc}</p>
        <ul className="mt-5 space-y-2">
          {w.features.map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-[13px] text-slate-700"><Check size={14} className="text-gold-deep shrink-0" />{f}</li>
          ))}
        </ul>
        <button onClick={() => onSelect(w.title, w.target)} data-testid={`workspace-cta-${w.id}`}
          className="mt-auto pt-6 inline-flex items-center gap-2 self-start font-semibold text-sm text-navy">
          <span className="link-underline">{w.cta}</span>
          <span className="grid h-8 w-8 place-items-center rounded-full border border-gold/50 text-gold-deep transition-[transform,background-color,color] duration-300 group-hover:rotate-45 group-hover:bg-gold group-hover:text-white"><ArrowUpRight size={15} /></span>
        </button>
      </div>
    </article>
  </Reveal>
);

export const Workspaces = ({ onSelect }) => (
  <section id="workspaces" className="bg-[#F5F5F5] py-24 sm:py-32" data-testid="workspaces-section">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHead eyebrow="Workspaces" title="Find the Workspace That Works for You." desc="Whether you need a private office, a dedicated desk, or a flexible place to work, explore workspace options designed to suit different professional needs." />
        <p className="hidden lg:block font-display italic text-8xl text-navy/[0.07] leading-none select-none" aria-hidden="true">06</p>
      </div>
      <div className="mt-14 grid gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
        {WORKSPACES.map((w, i) => <WorkspaceCard key={w.id} w={w} i={i} onSelect={onSelect} />)}
      </div>
    </div>
  </section>
);
