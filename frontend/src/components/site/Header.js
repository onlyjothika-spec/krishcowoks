import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { NAV } from "../../data/site";
import { navClick, scrollToId } from "../../lib/scroll";

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const go = (id) => { setOpen(false); scrollToId(id); };

  return (
    <header data-testid="site-header" className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ${scrolled ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_0_rgba(200,164,93,0.35)] py-2.5" : "bg-white/70 backdrop-blur-md py-4"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#home" onClick={navClick("home")} aria-label="Krish CoWorks home" data-testid="header-logo-link"><Logo /></a>
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={navClick(n.id)} data-testid={`nav-link-${n.id}`}
              className={`nav-link font-medium text-[13.5px] tracking-wide ${active === n.id ? "text-navy is-active" : "text-slate-600 hover:text-navy"}`}>{n.label}</a>
          ))}
          <button onClick={() => go("book-visit")} data-testid="header-book-visit-btn" className="btn-gold px-6 py-2.5 text-xs">BOOK A VISIT</button>
        </nav>
        <button className="lg:hidden grid h-11 w-11 place-items-center rounded-full border border-navy/15 text-navy" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} data-testid="mobile-menu-toggle">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}
            className="lg:hidden mx-4 mt-3 rounded-2xl border border-gold/30 bg-white p-5 shadow-2xl" data-testid="mobile-menu" aria-label="Mobile navigation">
            {NAV.map((n, i) => (
              <motion.a key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); go(n.id); }} data-testid={`mobile-nav-link-${n.id}`}
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}
                className="flex items-center justify-between border-b border-slate-100 py-3.5 font-display text-xl text-navy">
                {n.label}<span className="text-xs text-gold">0{i + 1}</span>
              </motion.a>
            ))}
            <button onClick={() => go("book-visit")} className="btn-gold mt-5 w-full py-3.5 text-sm" data-testid="mobile-book-visit-btn">BOOK A VISIT</button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
