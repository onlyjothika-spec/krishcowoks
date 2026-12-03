import { ArrowUpRight, Check } from "lucide-react";
import { WORKSPACES } from "@/data/site";
import { prefillService } from "@/lib/scroll";
import { Reveal, SectionHead } from "./Motion";

const WorkspaceCard = ({ w, i }) => (
  <Reveal delay={(i % 3) * 0.1} className="h-full">
    <article className="ws-card group flex h-full flex-col overflow-hidden rounded-[24px] border border-slate-200/80 bg-white" data-testid={`workspace-card-${w.id}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={w.image} alt={`${w.name} at Krish CoWorks`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.07]" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-nav text-xs font-semibold text-navy backdrop-blur">0{i + 1}</span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-serif text-2xl text-ink">{w.name}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{w.desc}</p>
        <ul className="mt-5 space-y-2.5">
          {w.features.map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-sm text-slate-700">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/15 text-gold-deep"><Check className="h-3 w-3" strokeWidth={3} /></span>{f}
            </li>
          ))}
        </ul>
        <button onClick={() => prefillService(w.name, "contact")} data-testid={`workspace-cta-${w.id}`}
          className="mt-auto flex items-center justify-between border-t border-slate-100 pt-5 font-nav text-sm font-semibold text-navy transition-colors duration-300 hover:text-gold-deep">
          <span className="mt-1">{w.cta}</span>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/50 text-gold-deep transition-[background-color,color,transform] duration-300 group-hover:rotate-45 group-hover:bg-gold group-hover:text-navy"><ArrowUpRight className="h-4 w-4" /></span>
        </button>
      </div>
    </article>
  </Reveal>
);

export const Workspaces = () => (
  <section id="workspaces" className="bg-white py-24 lg:py-32" data-testid="workspaces-section">
    <div className="container-x">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHead eyebrow="Workspaces" lines={["Find the Workspace", <em key="e" className="text-gold-deep">That Works for You.</em>]} />
        <Reveal delay={0.2} className="max-w-md">
          <p className="text-base leading-relaxed text-slate-600">Whether you need a private office, a dedicated desk, or a flexible place to work, explore workspace options designed to suit different professional needs.</p>
        </Reveal>
      </div>
      <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {WORKSPACES.map((w, i) => <WorkspaceCard key={w.id} w={w} i={i} />)}
      </div>
    </div>
  </section>
);
