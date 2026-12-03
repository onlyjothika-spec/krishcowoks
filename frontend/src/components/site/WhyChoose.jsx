import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BENEFITS, IMAGES } from "@/data/site";
import { Reveal, SectionHead } from "./Motion";

export const WhyChoose = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} id="why" className="grain relative overflow-hidden bg-navy py-24 text-white lg:py-32" data-testid="why-section">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHead dark eyebrow="Why Choose Krish CoWorks?" lines={["More Than Just", "a Workspace.", <em key="e" className="text-gold">A Better Way to Work.</em>]}
            text="A professional workspace can make every working day more comfortable and productive. Discover a space designed to support your everyday work and business needs." />
          <Reveal delay={0.2} className="mt-10">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] sm:aspect-[16/11] lg:aspect-[4/5]">
              <motion.img style={{ y, scale: 1.18 }} src={IMAGES.why} alt="Team working in an open coworking floor" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 ring-1 ring-inset ring-gold/30 rounded-[24px]" />
            </div>
          </Reveal>
        </div>
        <ol className="lg:col-span-7 lg:pt-4" data-testid="why-benefits-list">
          {BENEFITS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <li className="why-row group grid grid-cols-[auto_1fr] items-start gap-5 border-t border-gold/20 py-7 sm:grid-cols-[72px_1fr_auto] sm:gap-8 sm:py-9">
                <span className="font-serif text-3xl italic text-gold/80 sm:text-4xl">0{i + 1}</span>
                <div>
                  <h3 className="font-serif text-2xl text-white transition-colors duration-300 group-hover:text-gold sm:text-[28px]">{title}</h3>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-slate-300">{text}</p>
                </div>
                <span className="col-start-2 grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-gold transition-[background-color,color] duration-300 group-hover:bg-gold group-hover:text-navy sm:col-start-auto"><Icon className="h-5 w-5" strokeWidth={1.5} /></span>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
};
