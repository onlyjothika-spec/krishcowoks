import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { NAV } from "@/data/site";
import { scrollToId } from "@/lib/scroll";

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const go = (id) => { setOpen(false); scrollToId(id); };

  return (
    <header data-testid="nav-header"
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-xl transition-[box-shadow,border-color] duration-500 ${scrolled ? "border-black/5 shadow-[0_18px_40px_-28px_rgba(16,27,53,0.45)]" : "border-transparent"}`}>
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <button onClick={() => go("home")} aria-label="Krish CoWorks – back to top" data-testid="nav-logo"><Logo /></button>
        <nav className="hidden items-center gap-8 xl:gap-10 lg:flex" aria-label="Primary">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => go(n.id)} data-testid={`nav-link-${n.id}`} className="nav-link">{n.label}</button>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={() => go("book-visit")} data-testid="nav-cta-book-visit" className="btn btn-gold hidden sm:inline-flex">
            Book a Visit <ArrowUpRight className="h-4 w-4" />
          </button>
          <button onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
            data-testid="mobile-menu-trigger" className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-ink lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav key="mnav" data-testid="mobile-menu" aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden border-t border-slate-100 bg-white lg:hidden">
            <div className="flex flex-col px-5 py-4 sm:px-8">
              {NAV.map((n, i) => (
                <motion.button key={n.id} onClick={() => go(n.id)} data-testid={`mobile-nav-link-${n.id}`}
                  initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}
                  className="flex items-center justify-between border-b border-slate-100 py-4 text-left font-serif text-2xl text-ink">
                  {n.label} <span className="font-nav text-xs text-gold-deep">0{i + 1}</span>
                </motion.button>
              ))}
              <button onClick={() => go("book-visit")} data-testid="mobile-nav-book-visit" className="btn btn-gold mt-5 w-full justify-center">Book a Visit</button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
