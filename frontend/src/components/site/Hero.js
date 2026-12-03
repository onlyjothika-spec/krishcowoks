import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, MapPin, Phone, PlayCircle } from "lucide-react";
import { CONTACT, HIGHLIGHTS, IMAGES } from "../../data/site";
import { scrollToId } from "../../lib/scroll";

const ease = [0.22, 1, 0.36, 1];

const MaskLine = ({ children, delay, className = "" }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span className={`block ${className}`} initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.1, delay, ease }}>{children}</motion.span>
  </span>
);

const Fade = ({ children, delay, className = "" }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay, ease }}>{children}</motion.div>
);

const RotatingBadge = () => (
  <div className="absolute -top-10 right-6 sm:right-10 z-20 h-24 w-24 sm:h-28 sm:w-28 rounded-full bg-navy grid place-items-center shadow-2xl" data-testid="hero-rotating-badge">
    <svg viewBox="0 0 100 100" className="absolute inset-0 animate-[spin_18s_linear_infinite]" aria-hidden="true">
      <defs><path id="circ" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" /></defs>
      <text fill="#C8A45D" fontSize="9.4" letterSpacing="2.6" fontFamily="Poppins"><textPath href="#circ">WORK • CONNECT • GROW • </textPath></text>
    </svg>
    <span className="font-display italic text-2xl text-white">K</span>
  </div>
);

const HeroVisual = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.2]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 18 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };

  return (
    <div ref={ref} className="relative [perspective:1400px]" onMouseMove={onMove} onMouseLeave={reset}>
      <RotatingBadge />
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative [transform-style:preserve-3d]">
        <motion.div initial={{ clipPath: "inset(100% 0% 0% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }} transition={{ duration: 1.4, delay: 0.15, ease }}
          className="relative h-[420px] sm:h-[540px] lg:h-[640px] overflow-hidden rounded-[28px] lg:rounded-tr-[160px]">
          <motion.img style={{ y, scale }} src={IMAGES.hero} alt="Modern coworking office interior with workstations, lounge seating and natural light" className="absolute inset-0 h-full w-full object-cover" fetchpriority="high" data-testid="hero-image" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.9, ease }} style={{ transform: "translateZ(60px)" }}
          className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8 flex items-center gap-3 rounded-full bg-white/95 backdrop-blur px-4 py-2.5 shadow-xl" data-testid="hero-location-badge">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gold text-white"><MapPin size={17} /></span>
          <span className="leading-tight"><span className="block text-[10px] tracking-[0.2em] text-slate-500">LOCATION</span><span className="font-semibold text-navy text-sm">Ambattur, Chennai</span></span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export const Hero = () => (
  <section id="home" className="relative overflow-hidden bg-white pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24" data-testid="hero-section">
    <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full border border-gold/20" aria-hidden="true" />
    <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 items-center">
      <div className="order-2 lg:order-1 lg:col-span-7"><HeroVisual /></div>
      <div className="order-1 lg:order-2 lg:col-span-5">
        <Fade delay={0.1}><p className="eyebrow text-gold-deep flex items-center gap-3"><span className="h-px w-10 bg-gold" />COWORKING SPACE IN AMBATTUR, CHENNAI</p></Fade>
        <h1 className="mt-6 font-display font-bold text-navy text-[2.9rem] leading-[0.98] sm:text-6xl lg:text-[3.7rem] xl:text-[4.3rem] tracking-tight" data-testid="hero-heading">
          <MaskLine delay={0.25}>YOUR SPACE.</MaskLine>
          <MaskLine delay={0.42} className="italic text-gold font-semibold">YOUR GROWTH.</MaskLine>
        </h1>
        <Fade delay={0.75}><p className="mt-6 font-display text-xl sm:text-2xl text-navy/90">A Smarter Way to Work in Ambattur, Chennai.</p></Fade>
        <Fade delay={0.85}><p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 max-w-md">Discover a better way to work at Krish CoWorks. Experience a professional, comfortable, and well-equipped workspace designed to support productivity, collaboration, and business growth.</p></Fade>
        <Fade delay={0.95} className="mt-8 grid grid-cols-2 gap-x-4 gap-y-3 max-w-md">
          {HIGHLIGHTS.map(({ icon: Icon, label }) => (
            <div key={label} className="group flex items-center gap-3" data-testid={`hero-highlight-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/40 text-gold-deep transition-colors duration-300 group-hover:bg-gold group-hover:text-white"><Icon size={17} strokeWidth={1.6} /></span>
              <span className="text-[13px] font-medium text-navy">{label}</span>
            </div>
          ))}
        </Fade>
        <Fade delay={1.05} className="mt-9 flex flex-col sm:flex-row sm:flex-wrap gap-3">
          <button onClick={() => scrollToId("workspaces")} className="btn-navy px-6 py-3.5 text-sm" data-testid="hero-explore-workspaces-btn">Explore Workspaces <ArrowRight size={16} /></button>
          <button onClick={() => { scrollToId("gallery"); window.dispatchEvent(new CustomEvent("kc:tour")); }} className="btn-outline px-6 py-3.5 text-sm" data-testid="hero-virtual-tour-btn"><PlayCircle size={16} /> Virtual Tour</button>
          <button onClick={() => scrollToId("book-visit")} className="btn-gold px-6 py-3.5 text-sm" data-testid="hero-book-visit-btn">Book a Visit</button>
        </Fade>
        <Fade delay={1.15}><p className="mt-7 flex items-center gap-2 text-sm text-slate-600" data-testid="hero-contact-number"><Phone size={15} className="text-gold-deep" /> Call us: <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="font-semibold text-navy hover:text-gold-deep" data-testid="hero-phone-link">{CONTACT.phone}</a></p></Fade>
      </div>
    </div>
  </section>
);
