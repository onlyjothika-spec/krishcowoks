import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, y = 28, className = "", ...rest }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, delay, ease: EASE }}
    {...rest}
  >
    {children}
  </motion.div>
);

export const MaskLines = ({ lines, as: Tag = "h2", className = "", delay = 0, onLoad = false, testId }) => {
  const trigger = onLoad ? { animate: "show" } : { whileInView: "show", viewport: { once: true, amount: 0.15 } };
  return (
    <motion.div initial="hidden" {...trigger} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: delay } } }}>
      <Tag className={className} data-testid={testId}>
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <motion.span className="block" variants={{ hidden: { y: "112%" }, show: { y: "0%", transition: { duration: 1.1, ease: EASE } } }}>
              {line}
            </motion.span>
          </span>
        ))}
      </Tag>
    </motion.div>
  );
};

export const SectionHead = ({ eyebrow, lines, text, dark = false, className = "" }) => (
  <div className={`max-w-3xl ${className}`}>
    <Reveal>
      <p className={`eyebrow ${dark ? "text-gold" : "text-gold-deep"}`}>{eyebrow}</p>
    </Reveal>
    <MaskLines lines={lines} className={`mt-5 font-serif text-[34px] leading-[1.08] sm:text-5xl lg:text-[56px] tracking-tight ${dark ? "text-white" : "text-ink"}`} />
    {text && (
      <Reveal delay={0.15}>
        <p className={`mt-6 max-w-2xl text-base leading-relaxed md:text-lg ${dark ? "text-slate-300" : "text-slate-600"}`}>{text}</p>
      </Reveal>
    )}
  </div>
);
