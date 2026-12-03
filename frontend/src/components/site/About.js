import { ArrowRight, Check, MapPin } from "lucide-react";
import { IMAGES } from "../../data/site";
import { scrollToId } from "../../lib/scroll";
import { Reveal } from "./Reveal";

const WHY = ["Professional, comfortable working environment", "Flexible options from day passes to private offices", "Spaces for meetings and collaboration"];
const FEATURES = ["High-Speed Wi-Fi", "Power Backup", "Parking", "Meeting Rooms", "Cafeteria", "24/7 Security"];

export const About = () => (
  <section id="about" className="bg-white py-24 sm:py-32" data-testid="about-section">
    <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
      <Reveal className="relative">
        <div className="absolute -left-3 -top-3 sm:-left-5 sm:-top-5 h-full w-full rounded-2xl border border-gold/60" aria-hidden="true" />
        <div className="relative h-[380px] sm:h-[560px] overflow-hidden rounded-2xl">
          <img src={IMAGES.about} alt="Welcoming reception lounge in a modern office" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.5s] hover:scale-105" />
        </div>
        <div className="absolute -bottom-6 right-4 sm:right-8 rounded-xl bg-navy px-6 py-5 text-white shadow-2xl">
          <p className="font-display italic text-2xl text-gold">Your Space.</p>
          <p className="font-display text-lg">Your Growth.</p>
        </div>
      </Reveal>
      <div>
        <Reveal>
          <p className="eyebrow text-gold-deep">About Us</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] text-navy">A Workspace Designed Around the Way You Work.</h2>
          <p className="mt-6 text-sm sm:text-base leading-relaxed text-slate-600">Welcome to Krish CoWorks, a coworking space located in Ambattur, Chennai. We provide workspace options for professionals and businesses looking for a comfortable and professional working environment.</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F5F5F5] px-4 py-2 text-sm text-navy"><MapPin size={15} className="text-gold-deep" /> Ambattur, Chennai, Tamil Nadu</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-9 grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className="font-display text-xl text-navy">Why Choose Krish CoWorks?</h3>
            <ul className="mt-4 space-y-2.5">{WHY.map((w) => <li key={w} className="flex gap-2.5 text-sm text-slate-700"><Check size={15} className="mt-0.5 shrink-0 text-gold-deep" />{w}</li>)}</ul>
          </div>
          <div>
            <h3 className="font-display text-xl text-navy">Special Features of Our Office</h3>
            <div className="mt-4 flex flex-wrap gap-2">{FEATURES.map((f) => <span key={f} className="rounded-full border border-gold/40 px-3 py-1.5 text-xs font-medium text-navy">{f}</span>)}</div>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <button onClick={() => scrollToId("workspaces")} className="btn-navy mt-10 px-7 py-3.5 text-sm" data-testid="about-discover-btn">Discover Our Workspace <ArrowRight size={16} /></button>
        </Reveal>
      </div>
    </div>
  </section>
);
