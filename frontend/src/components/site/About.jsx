import { ArrowRight, MapPin, Check } from "lucide-react";
import { IMAGES, AMENITIES } from "@/data/site";
import { scrollToId } from "@/lib/scroll";
import { Reveal, SectionHead } from "./Motion";

const WHY = ["Flexible workspace options for individuals and teams", "A professional, comfortable working environment", "Spaces for meetings and collaboration"];

export const About = () => (
  <section id="about" className="bg-white py-24 lg:py-32" data-testid="about-section">
    <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
      <Reveal className="relative">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[5/4] lg:aspect-[4/5]">
          <img src={IMAGES.about} alt="Glass-partitioned offices along a bright corridor" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div className="absolute -bottom-6 -right-2 rounded-2xl bg-navy p-5 text-white shadow-2xl sm:-right-6 sm:p-6">
          <p className="font-serif text-2xl italic text-gold">Work • Connect • Grow</p>
          <p className="mt-1 font-nav text-xs uppercase tracking-[0.2em] text-slate-300">Ambattur, Chennai</p>
        </div>
        <span className="absolute -left-3 -top-3 -z-0 hidden h-24 w-24 rounded-tl-[28px] border-l-2 border-t-2 border-gold sm:block" />
      </Reveal>
      <div>
        <SectionHead eyebrow="About Us" lines={["A Workspace Designed", <em key="e" className="text-gold-deep">Around the Way You Work.</em>]}
          text="Welcome to Krish CoWorks, a coworking space located in Ambattur, Chennai. We provide workspace options for professionals and businesses looking for a comfortable and professional working environment." />
        <Reveal delay={0.15}>
          <p className="mt-6 flex items-center gap-2 text-sm text-slate-700"><MapPin className="h-4 w-4 text-gold-deep" /> Located in Ambattur, Chennai, Tamil Nadu</p>
          <div className="mt-8 grid gap-8 border-t border-slate-200 pt-8 sm:grid-cols-2">
            <div>
              <h3 className="font-serif text-xl text-ink">Why Choose Krish CoWorks?</h3>
              <ul className="mt-4 space-y-3">
                {WHY.map((w) => <li key={w} className="flex gap-2.5 text-sm text-slate-600"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />{w}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-xl text-ink">Special Features of Our Office</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {AMENITIES.map((a) => <li key={a.title} className="rounded-full border border-gold/40 px-3 py-1.5 text-xs font-medium text-navy">{a.title}</li>)}
              </ul>
            </div>
          </div>
          <button onClick={() => scrollToId("gallery")} className="btn btn-navy mt-10" data-testid="about-discover-btn">Discover Our Workspace <ArrowRight className="h-4 w-4" /></button>
        </Reveal>
      </div>
    </div>
  </section>
);
