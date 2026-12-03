import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Clock, Mail, MapPin, MessageCircle, Phone, Map, Send, CheckCircle2, Loader2 } from "lucide-react";
import { CONTACT, isPlaceholder } from "../../data/site";
import { apiError, validateContact } from "../../lib/scroll";
import { Field, ServiceSelect, inputCls } from "./FormField";
import { Reveal, SectionHead } from "./Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const EMPTY = { name: "", mobile: "", email: "", service: "", message: "" };

const DETAILS = [
  { icon: MapPin, label: "Office Address", value: CONTACT.address },
  { icon: Phone, label: "Contact Number", value: CONTACT.phone },
  { icon: MessageCircle, label: "WhatsApp Number", value: CONTACT.whatsapp },
  { icon: Mail, label: "Email Address", value: CONTACT.email },
  { icon: Map, label: "Google Maps Location", value: "Open in Google Maps", href: CONTACT.maps },
  { icon: Clock, label: "Working Hours", value: CONTACT.hours },
];

const contactAction = (type) => () => {
  const v = { call: CONTACT.phone, wa: CONTACT.whatsapp, mail: CONTACT.email }[type];
  if (isPlaceholder(v)) { toast.info("This contact detail hasn't been added yet. Please use the enquiry form."); return; }
  const digits = v.replace(/\D/g, "");
  if (type === "wa") window.open(`https://wa.me/${digits}`, "_blank", "noopener");
  else window.location.href = type === "call" ? `tel:${v.replace(/\s/g, "")}` : `mailto:${v}`;
};

const ContactDetails = () => (
  <div>
    <div className="grid gap-3 sm:grid-cols-2">
      {DETAILS.map(({ icon: Icon, label, value, href }) => (
        <div key={label} className="rounded-2xl border border-navy/[0.08] bg-white p-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-gold/50" data-testid={`contact-detail-${label.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
          <Icon size={18} className="text-gold-deep" strokeWidth={1.6} />
          <p className="mt-3 text-[11px] tracking-[0.18em] uppercase text-slate-500">{label}</p>
          {href ? <a href={href} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm font-medium text-gold-deep underline underline-offset-4" data-testid="contact-maps-link">{value}</a>
            : <p className="mt-1 text-sm font-medium text-navy break-words">{value}</p>}
        </div>
      ))}
    </div>
    <div className="mt-3 h-56 overflow-hidden rounded-2xl border border-gold/40" data-testid="map-embed">
      <iframe title="Krish CoWorks on Google Maps" src={CONTACT.mapEmbed} className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    </div>
    <div className="mt-5 flex flex-wrap gap-3">
      <button onClick={contactAction("call")} className="btn-navy px-5 py-3 text-sm" data-testid="contact-call-btn"><Phone size={15} /> Call Now</button>
      <button onClick={contactAction("wa")} className="btn-gold px-5 py-3 text-sm" data-testid="contact-whatsapp-btn"><MessageCircle size={15} /> WhatsApp</button>
      <button onClick={contactAction("mail")} className="btn-outline px-5 py-3 text-sm" data-testid="contact-email-btn"><Mail size={15} /> Email Us</button>
    </div>
  </div>
);

const EnquiryForm = ({ preset }) => {
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  useEffect(() => { if (preset?.target === "contact") setV((s) => ({ ...s, service: preset.service })); }, [preset]);
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: undefined }); };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validateContact(v);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("loading");
    try {
      await axios.post(`${API}/enquiries`, v);
      setStatus("done"); setV(EMPTY);
    } catch (err) { setStatus("idle"); toast.error(apiError(err)); }
  };

  if (status === "done") return (
    <div className="flex h-full flex-col items-center justify-center rounded-3xl bg-navy p-10 text-center text-white" data-testid="enquiry-success">
      <CheckCircle2 size={44} className="text-gold" />
      <h3 className="mt-5 font-display text-2xl">Thank you — your enquiry has been received.</h3>
      <p className="mt-3 text-sm text-zinc-300">Our team will get in touch with you about the available workspace options.</p>
      <button onClick={() => setStatus("idle")} className="btn-outline-light mt-7 px-5 py-2.5 text-sm" data-testid="enquiry-send-another-btn">Send another enquiry</button>
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl bg-white p-6 sm:p-9 shadow-[0_30px_80px_-40px_rgba(16,27,53,0.45)] border border-navy/[0.06]" data-testid="enquiry-form">
      <h3 className="font-display text-2xl text-navy">Send an Enquiry</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field id="enq-name" label="Name" required error={errors.name}><input id="enq-name" className={inputCls(errors.name)} value={v.name} onChange={set("name")} placeholder="Your full name" data-testid="enq-name-input" /></Field>
        <Field id="enq-mobile" label="Mobile Number" required error={errors.mobile}><input id="enq-mobile" type="tel" inputMode="tel" className={inputCls(errors.mobile)} value={v.mobile} onChange={set("mobile")} placeholder="10-digit mobile" data-testid="enq-mobile-input" /></Field>
        <Field id="enq-email" label="Email Address" required error={errors.email}><input id="enq-email" type="email" className={inputCls(errors.email)} value={v.email} onChange={set("email")} placeholder="you@company.com" data-testid="enq-email-input" /></Field>
        <Field id="enq-service" label="Interested Service" required error={errors.service}><ServiceSelect id="enq-service" value={v.service} onChange={set("service")} error={errors.service} /></Field>
        <div className="sm:col-span-2"><Field id="enq-message" label="Message"><textarea id="enq-message" rows={4} className={inputCls()} value={v.message} onChange={set("message")} placeholder="Tell us what you're looking for" data-testid="enq-message-input" /></Field></div>
      </div>
      <button type="submit" disabled={status === "loading"} className="btn-gold mt-7 w-full py-4 text-sm tracking-[0.14em]" data-testid="enquiry-submit-btn">
        {status === "loading" ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />} SEND ENQUIRY
      </button>
    </form>
  );
};

export const Contact = ({ preset }) => (
  <section id="contact" className="bg-[#F5F5F5] py-24 sm:py-32" data-testid="contact-section">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <SectionHead eyebrow="Contact Us" title="Let's Find the Right Workspace for You." desc="Have questions about our workspace options? Get in touch with us. Our team will help you explore the available options." />
      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <Reveal><ContactDetails /></Reveal>
        <Reveal delay={0.1}><EnquiryForm preset={preset} /></Reveal>
      </div>
    </div>
  </section>
);
