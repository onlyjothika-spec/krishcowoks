import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, PlayCircle, CalendarCheck, Phone } from "lucide-react";
import { HERO_HIGHLIGHTS, CONTACT, show, telHref } from "@/data/site";
import { scrollToId } from "@/lib/scroll";
import { MaskLines } from "./Motion";
import { HeroVisual } from "./HeroVisual";
import { ContactAction } from "./ContactAction";
import { OpenBadge } from "./OpenBadge";

const fade = (delay) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] } });

export const Hero = ({ onVirtualTour }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  return (
    <section id="home" ref={ref} className="grain relative overflow-hidden bg-navy text-white" data-testid="hero-section">
      <div className="mx-auto grid max-w-[1440px] lg:min-h-[calc(100svh-76px)] lg:grid-cols-12">
        <HeroVisual y={y} />
        <div className="relative flex flex-col justify-center px-5 pb-14 pt-8 sm:px-8 lg:col-span-5 lg:py-16 lg:pl-14 xl:pl-16 lg:pr-12">
          <motion.p {...fade(0.5)} className="eyebrow flex items-center gap-3 text-gold">
            <span className="h-px w-8 bg-gold" /> Coworking Space in Ambattur, Chennai
          </motion.p>
          <MaskLines onLoad delay={0.65} as="h1" testId="hero-headline"
            lines={["YOUR SPACE.", <span key="g" className="text-gold italic">YOUR GROWTH.</span>]}
            className="mt-6 font-serif text-[46px] font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:text-[64px] xl:text-[78px]" />
          <motion.h2 {...fade(1.05)} className="mt-6 font-serif text-xl text-white/95 md:text-2xl">A Smarter Way to Work in Ambattur, Chennai.</motion.h2>
          <motion.p {...fade(1.15)} className="mt-4 max-w-md text-[15px] leading-relaxed text-slate-300">
            Discover a better way to work at Krish CoWorks. Experience a professional, comfortable, and well-equipped workspace designed to support productivity, collaboration, and business growth.
          </motion.p>
          <motion.ul {...fade(1.25)} className="mt-8 grid grid-cols-2 gap-3" data-testid="hero-highlights">
            {HERO_HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label} className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 transition-colors duration-300 hover:border-gold/50">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-gold/40 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-navy"><Icon className="h-[18px] w-[18px]" strokeWidth={1.6} /></span>
                <span className="font-nav text-[13px] font-medium leading-tight text-white/90">{label}</span>
              </li>
            ))}
          </motion.ul>
          <motion.div {...fade(1.35)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button onClick={() => scrollToId("workspaces")} className="btn btn-gold justify-center" data-testid="hero-explore-workspaces-btn">Explore Workspaces <ArrowRight className="h-4 w-4" /></button>
            <button onClick={onVirtualTour} className="btn btn-outline-light justify-center" data-testid="hero-virtual-tour-btn"><PlayCircle className="h-4 w-4" /> Virtual Tour</button>
            <button onClick={() => scrollToId("book-visit")} className="btn btn-ghost-light justify-center" data-testid="hero-book-visit-btn"><CalendarCheck className="h-4 w-4" /> Book a Visit</button>
          </motion.div>
          <motion.div {...fade(1.45)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/10 pt-6">
            <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-gold"><Phone className="h-4 w-4" /></span>
            <div>
              <p className="font-nav text-[11px] uppercase tracking-[0.2em] text-slate-400">Call us</p>
              <ContactAction href={telHref} missing="Our phone number" testId="hero-phone-link" className="font-serif text-lg text-white hover:text-gold">
                {show(CONTACT.phone, "[Contact Number]")}
              </ContactAction>
            </div>
            </div>
            <OpenBadge dark testId="hero-open-badge" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
