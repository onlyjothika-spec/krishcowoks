import { Instagram, Facebook, Linkedin, Youtube } from "lucide-react";
import { toast } from "sonner";
import { NAV, WORKSPACES, CONTACT, show } from "@/data/site";
import { scrollToId, prefillService } from "@/lib/scroll";
import { Logo } from "./Logo";

const SOCIAL = [
  { icon: Instagram, label: "Instagram" }, { icon: Facebook, label: "Facebook" },
  { icon: Linkedin, label: "LinkedIn" }, { icon: Youtube, label: "YouTube" },
];
const soon = (what) => toast.info(`${what} will be added soon.`);
const linkCls = "text-[15px] text-slate-300 transition-colors duration-300 hover:text-gold";
const Col = ({ title, children }) => (
  <div>
    <h3 className="font-nav text-xs font-semibold uppercase tracking-[0.22em] text-gold">{title}</h3>
    <ul className="mt-6 space-y-3">{children}</ul>
  </div>
);

export const Footer = () => (
  <footer className="grain relative bg-[#0B1224] pt-20 text-white" data-testid="site-footer">
    <div className="container-x">
      <div className="grid gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-slate-300">A coworking space in Ambattur, Chennai, with workspace options for professionals, freelancers, startups and business teams.</p>
          <p className="mt-6 font-serif text-lg italic text-gold">WORK • CONNECT • GROW</p>
          <div className="mt-6 flex gap-3">
            {SOCIAL.map(({ icon: Icon, label }) => (
              <button key={label} onClick={() => soon(`Our ${label} page`)} aria-label={`${label} (coming soon)`} data-testid={`footer-social-${label.toLowerCase()}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-slate-300 transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy"><Icon className="h-4 w-4" /></button>
            ))}
          </div>
        </div>
        <Col title="Quick Links">
          {NAV.map((n) => <li key={n.id}><button onClick={() => scrollToId(n.id)} className={linkCls} data-testid={`footer-link-${n.id}`}>{n.label}</button></li>)}
        </Col>
        <Col title="Workspace Services">
          {WORKSPACES.map((w) => <li key={w.id}><button onClick={() => prefillService(w.name, "contact")} className={linkCls} data-testid={`footer-service-${w.id}`}>{w.name}</button></li>)}
        </Col>
        <Col title="Contact Information">
          <li className="text-[15px] text-slate-300">{show(CONTACT.address, "[Full Address]")}</li>
          <li className="text-[15px] text-slate-300">{show(CONTACT.phone, "[Contact Number]")}</li>
          <li className="break-words text-[15px] text-slate-300">{show(CONTACT.email, "[Email Address]")}</li>
          <li className="text-[15px] text-slate-300">{show(CONTACT.hours, "[Working Hours]")}</li>
        </Col>
      </div>
      <div className="flex flex-col gap-4 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Krish CoWorks. All rights reserved.</p>
        <div className="flex gap-6">
          <button onClick={() => soon("Privacy Policy")} className="hover:text-gold" data-testid="footer-privacy">Privacy Policy</button>
          <button onClick={() => soon("Terms & Conditions")} className="hover:text-gold" data-testid="footer-terms">Terms & Conditions</button>
          <a href="/admin" className="hover:text-gold" data-testid="footer-owner-login">Owner Login</a>
        </div>
      </div>
    </div>
    <p aria-hidden="true" className="pointer-events-none select-none overflow-hidden whitespace-nowrap text-center font-serif text-[18vw] leading-[0.8] text-white/[0.04]">Krish CoWorks</p>
  </footer>
);
