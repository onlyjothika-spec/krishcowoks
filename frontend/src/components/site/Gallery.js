import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY } from "../../data/site";
import { Reveal, SectionHead } from "./Reveal";

const Lightbox = ({ index, setIndex }) => {
  const n = GALLERY.length;
  const prev = useCallback(() => setIndex((i) => (i - 1 + n) % n), [n, setIndex]);
  const next = useCallback(() => setIndex((i) => (i + 1) % n), [n, setIndex]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    window.__lenis?.stop();
    return () => { window.removeEventListener("keydown", onKey); window.__lenis?.start(); };
  }, [prev, next, setIndex]);

  const item = GALLERY[index];
  return (
    <motion.div className="fixed inset-0 z-[80] bg-[#0a1124]/95 backdrop-blur-md flex flex-col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Gallery lightbox" data-testid="gallery-lightbox">
      <div className="flex items-center justify-between px-5 sm:px-8 py-5 text-white">
        <p className="eyebrow text-gold" data-testid="lightbox-caption">{String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} — {item.title}</p>
        <button onClick={() => setIndex(null)} className="grid h-11 w-11 place-items-center rounded-full border border-white/25 hover:bg-white hover:text-navy transition-colors" aria-label="Close gallery" data-testid="lightbox-close-btn"><X size={20} /></button>
      </div>
      <div className="relative flex-1 flex items-center justify-center px-4 sm:px-20 pb-8">
        <AnimatePresence initial={false}>
          <motion.img key={index} src={item.img} alt={`Krish CoWorks ${item.title}`} className="absolute max-h-[78vh] max-w-[calc(100%-2rem)] sm:max-w-[calc(100%-10rem)] rounded-xl object-contain shadow-2xl"
            initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: 0.45 }} data-testid="lightbox-image" />
        </AnimatePresence>
        <button onClick={prev} className="lb-nav left-3 sm:left-6" aria-label="Previous image" data-testid="lightbox-prev-btn"><ChevronLeft size={22} /></button>
        <button onClick={next} className="lb-nav right-3 sm:right-6" aria-label="Next image" data-testid="lightbox-next-btn"><ChevronRight size={22} /></button>
      </div>
    </motion.div>
  );
};

export const Gallery = () => {
  const [index, setIndex] = useState(null);
  useEffect(() => {
    const open = () => { setTimeout(() => setIndex(0), 900); };
    window.addEventListener("kc:tour", open);
    return () => window.removeEventListener("kc:tour", open);
  }, []);

  return (
    <section id="gallery" className="bg-[#F5F5F5] py-24 sm:py-32" data-testid="gallery-section">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead eyebrow="Gallery" title="Take a Look Around Your Next Workspace." desc="Explore the interiors and spaces at Krish CoWorks and discover an environment designed for comfortable and productive working." />
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[240px] sm:auto-rows-[260px] lg:auto-rows-[230px] gap-4 lg:grid-flow-dense">
          {GALLERY.map((g, i) => (
            <Reveal key={g.title} delay={(i % 4) * 0.06} className={`${g.span} ${i === 0 ? "sm:col-span-2" : ""} ${i === 4 ? "sm:col-span-2" : ""}`}>
              <button onClick={() => setIndex(i)} className="group relative block h-full w-full overflow-hidden rounded-2xl text-left" aria-label={`Enlarge ${g.title}`} data-testid={`gallery-item-${i}`}>
                <img src={g.img} alt={`Krish CoWorks ${g.title}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                  <span><span className="block text-[11px] tracking-[0.22em] text-gold">0{i + 1}</span><span className="font-display text-xl text-white">{g.title}</span></span>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 backdrop-blur text-white opacity-0 translate-y-2 transition-[opacity,transform] duration-500 group-hover:opacity-100 group-hover:translate-y-0"><Expand size={16} /></span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <AnimatePresence>{index !== null && <Lightbox index={index} setIndex={setIndex} />}</AnimatePresence>
    </section>
  );
};
