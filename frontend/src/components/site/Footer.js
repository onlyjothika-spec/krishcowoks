import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { CONTACT, NAV, WORKSPACES } from "../../data/site";
import { navClick } from "../../lib/scroll";

const Col = ({ title, children }) => (
  <div><h3 className="eyebrow text-gold">{title}</h3><div className="mt-5 space-y-3 text-sm text-zinc-300">{children}</div></div>
);

export const Footer = () => (
  <footer className="bg-[#0B1328] text-white" data-testid="site-footer">
    <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-20 pb-10">
      <p className="font-display italic text-[13vw] lg:text-[9rem] leading-none text-white/[0.06] select-none" aria-hidden="true">Krish CoWorks</p>
      <div className="mt-10 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src="/logo-full.jpg" alt="Krish CoWorks logo — Work • Connect • Grow" width="176" height="172" loading="lazy" className="w-44 rounded-xl" data-testid="footer-logo" />
          <p className="mt-6 text-sm leading-relaxed text-zinc-300">A coworking space in Ambattur, Chennai offering workspace options for professionals, freelancers, startups and teams.</p>
          <p className="mt-4 text-xs tracking-[0.3em] text-gold">WORK • CONNECT • GROW</p>
        </div>
        <Col title="Quick Links">{NAV.map((n) => <a key={n.id} href={`#${n.id}`} onClick={navClick(n.id)} className="block hover:text-gold transition-colors" data-testid={`footer-link-${n.id}`}>{n.label}</a>)}</Col>
        <Col title="Workspace Services">{WORKSPACES.map((w) => <a key={w.id} href="#workspaces" onClick={navClick("workspaces")} className="block hover:text-gold transition-colors">{w.title}</a>)}</Col>
        <Col title="Contact">
          <p>{CONTACT.address}</p>
          <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="block hover:text-gold">{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`} className="block break-all hover:text-gold">{CONTACT.email}</a>
          <p>{CONTACT.hours}</p>
          <div className="flex gap-3 pt-2">
            {[Instagram, Facebook, Linkedin, Youtube].map((I, i) => (
              <a key={i} href="#home" onClick={navClick("home")} aria-label="Social media link placeholder" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-zinc-300 transition-[background-color,color,border-color] duration-300 hover:bg-gold hover:text-navy hover:border-gold" data-testid={`footer-social-${i}`}><I size={16} /></a>
            ))}
          </div>
        </Col>
      </div>
      <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Krish CoWorks. All rights reserved.</p>
        <div className="flex gap-6"><a href="#home" onClick={navClick("home")} className="hover:text-gold" data-testid="footer-privacy-link">Privacy Policy</a><a href="#home" onClick={navClick("home")} className="hover:text-gold" data-testid="footer-terms-link">Terms &amp; Conditions</a></div>
      </div>
    </div>
  </footer>
);
