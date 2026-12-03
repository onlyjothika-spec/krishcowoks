import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, y = 36, className = "", as = "div" }) => {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
};

export const SectionHead = ({ eyebrow, title, desc, light = false, align = "left" }) => (
  <Reveal className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
    <p className={`eyebrow ${light ? "text-gold" : "text-gold-deep"}`}>{eyebrow}</p>
    <h2 className={`mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.08] tracking-tight ${light ? "text-white" : "text-navy"}`}>{title}</h2>
    {desc && <p className={`mt-5 text-sm sm:text-base leading-relaxed ${light ? "text-zinc-300" : "text-slate-600"}`}>{desc}</p>}
  </Reveal>
);
