import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { getLenis } from "@/lib/scroll";

const navBtn = "grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy";

export const Lightbox = ({ items, index, onClose, onNav }) => {
  const open = index !== null && !!items[index];
  const item = open ? items[index] : null;

  useEffect(() => {
    if (!open) return undefined;
    const key = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", key);
    getLenis()?.stop();
    return () => { window.removeEventListener("keydown", key); getLenis()?.start(); };
  }, [open, onClose, onNav]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div key="lightbox" role="dialog" aria-modal="true" aria-label="Photo gallery" data-testid="gallery-lightbox-modal"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[80] flex flex-col bg-[#0B1224]/95 backdrop-blur-xl" onClick={onClose}>
          <div className="flex items-center justify-between px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
            <p className="font-nav text-sm text-slate-300"><span className="text-gold">{String(index + 1).padStart(2, "0")}</span> / {String(items.length).padStart(2, "0")} · <span className="font-serif text-lg text-white" data-testid="lightbox-title">{item.title}</span></p>
            <button onClick={onClose} className={navBtn} aria-label="Close gallery" data-testid="lightbox-close"><X className="h-5 w-5" /></button>
          </div>
          <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
            <AnimatePresence initial={false}>
              <motion.img key={item.src} src={item.src} alt={`${item.title} at Krish CoWorks`}
                initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 m-auto max-h-full max-w-full rounded-xl object-contain px-4 sm:px-24" data-testid="lightbox-image" />
            </AnimatePresence>
            <button onClick={() => onNav(-1)} className={`${navBtn} absolute left-3 top-1/2 -translate-y-1/2 sm:left-8`} aria-label="Previous photo" data-testid="lightbox-prev"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={() => onNav(1)} className={`${navBtn} absolute right-3 top-1/2 -translate-y-1/2 sm:right-8`} aria-label="Next photo" data-testid="lightbox-next"><ChevronRight className="h-5 w-5" /></button>
          </div>
          <div className="flex justify-center gap-2 overflow-x-auto px-5 py-5" onClick={(e) => e.stopPropagation()}>
            {items.map((g, i) => (
              <button key={g.src} onClick={() => onNav(i - index)} aria-label={`Show ${g.title}`} data-testid={`lightbox-thumb-${i}`}
                className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-[border-color,opacity] duration-300 ${i === index ? "border-gold" : "border-transparent opacity-50 hover:opacity-100"}`}>
                <img src={g.src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
