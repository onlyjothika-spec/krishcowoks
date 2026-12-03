import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BENEFITS, IMAGES } from "../../data/site";
import { Reveal, SectionHead } from "./Reveal";

export const WhyChoose = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="relative bg-navy py-24 sm:py-32 text-white overflow-hidden" data-testid="why-choose-section">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
          <SectionHead light eyebrow="Why Krish CoWorks" title="More Than Just a Workspace. A Better Way to Work." desc="A professional workspace can make every working day more comfortable and productive. Discover a space designed to support your everyday work and business needs." />
          <Reveal delay={0.15} className="mt-10 relative h-64 sm:h-80 overflow-hidden rounded-t-[140px] rounded-b-2xl border border-gold/30">
            <motion.img style={{ y, scale: 1.18 }} src={IMAGES.why} alt="Bright coworking lounge with plants beside large windows" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </Reveal>
        </div>
        <ol className="lg:col-span-7 border-t border-gold/25">
          {BENEFITS.map(({ icon: Icon, title, desc }, i) => (
            <Reveal as="li" key={title} delay={i * 0.05} className="group grid grid-cols-[auto_1fr] sm:grid-cols-[72px_auto_1fr] items-start gap-x-5 gap-y-2 border-b border-gold/25 py-7 sm:py-8">
              <span className="hidden sm:block font-display italic text-3xl text-gold/80">0{i + 1}</span>
              <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-gold transition-[background-color,color,transform] duration-500 group-hover:bg-gold group-hover:text-navy group-hover:-rotate-12"><Icon size={20} strokeWidth={1.5} /></span>
              <div data-testid={`benefit-${i + 1}`}>
                <h3 className="font-display text-xl sm:text-2xl transition-transform duration-500 group-hover:translate-x-2">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300 max-w-lg">{desc}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};
