import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { CalendarCheck, CheckCircle2, Loader2 } from "lucide-react";
import { IMAGES } from "../../data/site";
import { apiError, validateContact } from "../../lib/scroll";
import { Field, ServiceSelect, inputCls } from "./FormField";
import { Reveal } from "./Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const EMPTY = { name: "", mobile: "", email: "", service: "", visit_date: "", visit_time: "", visitors: "1", message: "" };

const Success = ({ onReset }) => (
  <div className="flex min-h-[460px] flex-col items-center justify-center text-center p-8" data-testid="visit-success">
    <CheckCircle2 size={48} className="text-gold-deep" />
    <h3 className="mt-5 font-display text-2xl text-navy">Visit request received.</h3>
    <p className="mt-3 max-w-sm text-sm text-slate-600">This is a request, not a confirmed booking yet. Our team will contact you to confirm your visit date and time.</p>
    <button onClick={onReset} className="btn-outline mt-7 px-5 py-2.5 text-sm" data-testid="visit-request-another-btn">Request another visit</button>
  </div>
);

export const BookVisit = ({ preset }) => {
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const today = new Date().toISOString().slice(0, 10);
  useEffect(() => { if (preset?.target === "book-visit") setV((s) => ({ ...s, service: preset.service })); }, [preset]);
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: undefined }); };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validateContact(v, true);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("loading");
    try {
      await axios.post(`${API}/visits`, { ...v, visitors: Number(v.visitors) });
      setStatus("done"); setV(EMPTY);
    } catch (err) { setStatus("idle"); toast.error(apiError(err)); }
  };

  const f = (id, label, type, props = {}) => (
    <Field id={`visit-${id}`} label={label} required={props.required !== false} error={errors[id]}>
      <input id={`visit-${id}`} type={type} className={inputCls(errors[id])} value={v[id]} onChange={set(id)} data-testid={`visit-${id}-input`} {...props} required={undefined} />
    </Field>
  );

  return (
    <section id="book-visit" className="relative overflow-hidden py-24 sm:py-32" data-testid="book-visit-section">
      <img src={IMAGES.visit} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-navy/80" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 items-center">
        <Reveal className="lg:col-span-5 text-white">
          <p className="eyebrow text-gold flex items-center gap-2"><CalendarCheck size={15} /> Book a Visit</p>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.04]">Come See Your Next <em className="text-gold">Workspace.</em></h2>
          <p className="mt-6 text-sm sm:text-base leading-relaxed text-zinc-200 max-w-md">Explore our workspace, experience the facilities, and discover an environment designed to help you work better and grow further.</p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="rounded-3xl bg-white/95 backdrop-blur-xl shadow-2xl border border-gold/30">
            {status === "done" ? <Success onReset={() => setStatus("idle")} /> : (
              <form onSubmit={submit} noValidate className="p-6 sm:p-9" data-testid="visit-form">
                <div className="grid gap-4 sm:grid-cols-2">
                  {f("name", "Full Name", "text", { placeholder: "Your full name" })}
                  {f("mobile", "Mobile Number", "tel", { placeholder: "10-digit mobile", inputMode: "tel" })}
                  {f("email", "Email Address", "email", { placeholder: "you@company.com" })}
                  <Field id="visit-service" label="Interested Service" required error={errors.service}><ServiceSelect id="visit-service" value={v.service} onChange={set("service")} error={errors.service} /></Field>
                  {f("visit_date", "Visit Date", "date", { min: today })}
                  {f("visit_time", "Visit Time", "time")}
                  {f("visitors", "Number of Visitors", "number", { min: 1, max: 20 })}
                  <div className="sm:col-span-2"><Field id="visit-message" label="Message"><textarea id="visit-message" rows={3} className={inputCls()} value={v.message} onChange={set("message")} placeholder="Anything we should know before your visit?" data-testid="visit-message-input" /></Field></div>
                </div>
                <button type="submit" disabled={status === "loading"} className="btn-navy mt-7 w-full py-4 text-sm tracking-[0.14em]" data-testid="visit-submit-btn">
                  {status === "loading" && <Loader2 size={16} className="animate-spin" />} BOOK MY VISIT
                </button>
                <p className="mt-3 text-center text-xs text-slate-500">Your visit is confirmed only after our team contacts you.</p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
