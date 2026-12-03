import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CalendarCheck, Eye, Coffee } from "lucide-react";
import { IMAGES } from "@/data/site";
import { Reveal, SectionHead } from "./Motion";
import { BookVisitForm } from "./BookVisitForm";

const STEPS = [
  { icon: CalendarCheck, text: "Pick a date and time that suits you" },
  { icon: Eye, text: "Walk through the workspace and facilities" },
  { icon: Coffee, text: "Find the option that fits the way you work" },
];

export const BookVisit = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="book-visit" ref={ref} className="relative overflow-hidden py-24 lg:py-32" data-testid="book-visit-section">
      <motion.img src={IMAGES.visit} alt="" aria-hidden="true" style={{ y, scale: 1.2 }} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-[#0B1224]/85" />
      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:pt-6">
          <SectionHead dark eyebrow="Book a Visit" lines={["Come See Your", <em key="e" className="text-gold">Next Workspace.</em>]}
            text="Explore our workspace, experience the facilities, and discover an environment designed to help you work better and grow further." />
          <ul className="mt-10 space-y-4">
            {STEPS.map(({ icon: Icon, text }, i) => (
              <Reveal key={text} delay={0.1 * i}>
                <li className="flex items-center gap-4 text-white/90">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-gold"><Icon className="h-5 w-5" strokeWidth={1.5} /></span>
                  <span className="text-[15px]">{text}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <div className="rounded-[28px] border border-white/40 bg-white p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:p-10">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-gold-deep">Visit request</p>
                <h3 className="mt-2 font-serif text-3xl text-ink">Plan your visit</h3>
              </div>
              <span className="hidden font-serif text-5xl italic text-gold/40 sm:block">K</span>
            </div>
            <BookVisitForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
};
