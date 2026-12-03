import { MapPin, Phone, MessageCircle, Mail, Navigation, Clock, ArrowUpRight } from "lucide-react";
import { CONTACT, show, telHref, waHref, mailHref, mapsHref, mapEmbed } from "@/data/site";
import { Reveal, SectionHead } from "./Motion";
import { ContactAction } from "./ContactAction";
import { EnquiryForm } from "./EnquiryForm";
import { OpenBadge } from "./OpenBadge";

const CARDS = [
  { id: "address", icon: MapPin, label: "Office Address", value: show(CONTACT.address, "[Full Address]"), href: mapsHref, external: true, missing: "Our address" },
  { id: "phone", icon: Phone, label: "Contact Number", value: show(CONTACT.phone, "[Phone Number]"), href: telHref, missing: "Our phone number" },
  { id: "whatsapp", icon: MessageCircle, label: "WhatsApp Number", value: show(CONTACT.whatsapp, "[WhatsApp Number]"), href: waHref, external: true, missing: "Our WhatsApp number" },
  { id: "maps", icon: Navigation, label: "Google Maps Location", value: "Open directions", href: mapsHref, external: true, missing: "Map link" },
  { id: "hours", icon: Clock, label: "Working Hours", value: show(CONTACT.hours, "[Working Hours]"), wide: true },
  { id: "email", icon: Mail, label: "Email Address", value: show(CONTACT.email, "[Email Address]"), href: mailHref, missing: "Our email", wide: true },
];

const InfoCard = ({ c }) => {
  const Icon = c.icon;
  const body = (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-navy"><Icon className="h-5 w-5" strokeWidth={1.6} /></span>
      <span className="min-w-0 flex-1">
        <span className="block font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">{c.label}</span>
        <span className="mt-1 block [overflow-wrap:anywhere] text-[15px] font-medium text-ink">{c.value}</span>
        {c.id === "hours" && <span className="mt-2 block"><OpenBadge testId="contact-open-badge" /></span>}
      </span>
      {c.id !== "hours" && <ArrowUpRight className="h-4 w-4 shrink-0 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
    </>
  );
  const cls = "group flex h-full w-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left transition-[border-color,box-shadow] duration-300 hover:border-gold/60 hover:shadow-[0_18px_40px_-24px_rgba(16,27,53,0.4)]";
  if (c.id === "hours") return <div className={cls} data-testid="contact-card-hours">{body}</div>;
  return <ContactAction href={c.href} external={c.external} missing={c.missing} className={cls} testId={`contact-card-${c.id}`}>{body}</ContactAction>;
};

export const Contact = () => (
  <section id="contact" className="bg-white py-24 lg:py-32" data-testid="contact-section">
    <div className="container-x">
      <SectionHead eyebrow="Contact Us" lines={["Let's Find the Right", <em key="e" className="text-gold-deep">Workspace for You.</em>]}
        text="Have questions about our workspace options? Get in touch with us. Our team will help you explore the available options." />
      <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">{CARDS.map((c) => <div key={c.id} className={c.wide ? "sm:col-span-2" : ""}><InfoCard c={c} /></div>)}</div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ContactAction href={telHref} missing="Our phone number" testId="contact-call-now-btn" className="btn btn-navy flex-1 justify-center"><Phone className="h-4 w-4" /> Call Now</ContactAction>
            <ContactAction href={waHref} external missing="Our WhatsApp number" testId="contact-whatsapp-btn" className="btn flex-1 justify-center bg-[#1FAF5A] text-white hover:bg-[#178a47]"><MessageCircle className="h-4 w-4" /> WhatsApp</ContactAction>
            <ContactAction href={mailHref} missing="Our email" testId="contact-email-btn" className="btn btn-outline-dark flex-1 justify-center"><Mail className="h-4 w-4" /> Email Us</ContactAction>
          </div>
          <div className="grid grid-cols-[0.85fr_1.15fr] gap-3">
          <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="group relative block h-[300px] overflow-hidden rounded-[22px] border border-slate-200" data-testid="contact-building-link" aria-label="Krish CoWorks building – open location in Google Maps">
            <img src="/images/building.jpg" alt="Krish CoWorks building entrance in Ambattur, Chennai" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-3 pt-10 font-nav text-[12px] font-semibold text-white">Our building<span className="block font-normal text-white/80">Tap for directions</span></span>
          </a>
          <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-[22px] border border-slate-200" data-testid="contact-map-link" aria-label="Open location in Google Maps">
            <iframe title="Krish CoWorks location map" src={mapEmbed} loading="lazy" className="pointer-events-none h-[300px] w-full grayscale-[40%]" referrerPolicy="no-referrer-when-downgrade" />
            <span className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-navy px-3 py-2 font-nav text-[12px] font-semibold text-white shadow-lg transition-colors duration-300 group-hover:bg-gold group-hover:text-navy"><Navigation className="h-3.5 w-3.5" /> Google Maps</span>
          </a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-[28px] border border-slate-200 bg-mist p-6 sm:p-10">
            <h3 className="font-serif text-3xl text-ink">Send an Enquiry</h3>
            <p className="mb-8 mt-2 text-sm text-slate-600">Fields marked * are required.</p>
            <EnquiryForm />
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
