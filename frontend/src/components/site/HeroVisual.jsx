import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MapPin } from "lucide-react";
import { IMAGES, LOGO_MARK } from "@/data/site";

const RotatingBadge = () => (
  <div className="absolute right-5 top-5 h-28 w-28 sm:h-32 sm:w-32" aria-hidden="true">
    <svg viewBox="0 0 120 120" className="h-full w-full animate-[spin_22s_linear_infinite]">
      <defs><path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
      <circle cx="60" cy="60" r="58" fill="rgba(16,27,53,0.55)" />
      <text fill="#C8A45D" fontSize="11" fontFamily="Poppins" fontWeight="600">
        <textPath href="#circ" textLength="286" lengthAdjust="spacing">WORK • CONNECT • GROW • </textPath>
      </text>
    </svg>
    <span className="absolute inset-0 grid place-items-center"><img src={LOGO_MARK} alt="" className="h-12 w-12 rounded-full object-cover sm:h-14 sm:w-14" /></span>
  </div>
);

export const HeroVisual = ({ y }) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [3.5, -3.5]), { stiffness: 110, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4.5, 4.5]), { stiffness: 110, damping: 18 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };

  return (
    <div className="relative p-3 sm:p-5 lg:col-span-7 lg:py-6 lg:pl-6 lg:pr-0 [perspective:1600px]" onMouseMove={onMove} onMouseLeave={reset}>
      <motion.div style={{ rotateX, rotateY }} className="relative h-[54vh] min-h-[340px] overflow-hidden rounded-[28px] lg:h-full lg:min-h-[640px]"
        initial={{ clipPath: "inset(100% 0% 0% 0% round 28px)" }} animate={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
        transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1] }}>
        <motion.img src={IMAGES.hero} alt="Modern coworking interior with workstations, lounge seating and warm lighting"
          style={{ y }} initial={{ scale: 1.32 }} animate={{ scale: 1.14 }} transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" data-testid="hero-image" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(16,27,53,0)_45%,rgba(16,27,53,0.75)_100%)]" />
        <RotatingBadge />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.8 }}
          className="glass absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl p-3 pr-5 sm:right-auto" data-testid="hero-location-badge">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold text-navy"><MapPin className="h-5 w-5" /></span>
          <span>
            <span className="block font-nav text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">Location</span>
            <span className="block font-serif text-lg text-white">Ambattur, Chennai.</span>
          </span>
        </motion.div>
      </motion.div>
      <span className="pointer-events-none absolute left-1 top-1 hidden h-16 w-16 border-l border-t border-gold/70 lg:block" />
    </div>
  );
};
