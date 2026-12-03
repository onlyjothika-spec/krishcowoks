import { Loader2, CheckCircle2, MessageCircle } from "lucide-react";
import { SERVICES, waHref } from "@/data/site";

export const waMessage = (title, rows) =>
  `*${title}* – Krish CoWorks\n\n` + rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");

export const inputCls = (err) =>
  `w-full rounded-xl border bg-white px-4 py-3.5 text-[15px] text-ink placeholder:text-slate-400 outline-none transition-[border-color,box-shadow] duration-200 focus:border-gold focus:ring-4 focus:ring-gold/15 ${err ? "border-red-400" : "border-slate-200"}`;

export const Field = ({ id, label, error, required, children, className = "" }) => (
  <div className={className}>
    <label htmlFor={id} className="mb-2 block font-nav text-[12px] font-semibold uppercase tracking-[0.14em] text-navy/80">
      {label}{required && <span className="text-red-500"> *</span>}
    </label>
    {children}
    {error && <p id={`${id}-error`} role="alert" data-testid={`${id}-error`} className="mt-1.5 text-[13px] text-red-600">{error}</p>}
  </div>
);

export const TextInput = ({ id, form, name, ...props }) => (
  <input id={id} name={name} value={form.values[name]} onChange={form.set(name)} className={inputCls(form.errors[name])}
    aria-invalid={!!form.errors[name]} aria-describedby={form.errors[name] ? `${id}-error` : undefined} data-testid={`${id}-input`} {...props} />
);

export const ServiceSelect = ({ id, form }) => (
  <select id={id} value={form.values.service} onChange={form.set("service")} className={`${inputCls(form.errors.service)} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23101B35%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[right_1rem_center] bg-no-repeat pr-10`}
    aria-invalid={!!form.errors.service} data-testid={`${id}-select`}>
    <option value="">Select a service</option>
    {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
  </select>
);

export const SubmitButton = ({ loading, children, testId }) => (
  <button type="submit" disabled={loading} data-testid={testId} className="btn btn-gold w-full justify-center py-4 disabled:opacity-70">
    {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : children}
  </button>
);

export const SuccessPanel = ({ title, children, onReset, testId, waText }) => (
  <div className="flex flex-col items-start rounded-2xl border border-emerald-200 bg-emerald-50 p-6" role="status" data-testid={testId}>
    <CheckCircle2 className="h-8 w-8 text-emerald-600" />
    <h3 className="mt-4 font-serif text-2xl text-ink">{title}</h3>
    <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{children}</p>
    {waText && waHref && (
      <div className="mt-5 w-full">
        <a href={`${waHref}?text=${encodeURIComponent(waText)}`} target="_blank" rel="noopener noreferrer" data-testid={`${testId}-whatsapp-btn`}
          className="btn w-full justify-center bg-[#1FAF54] py-4 text-white hover:bg-[#178F44]">
          <MessageCircle className="h-5 w-5" /> Send details on WhatsApp
        </a>
        <p className="mt-2 text-[13px] text-slate-600">Opens WhatsApp with your details filled in — just tap Send for a faster reply.</p>
      </div>
    )}
    <button type="button" onClick={onReset} className="mt-5 font-nav text-sm font-semibold text-navy underline underline-offset-4 hover:text-gold-deep" data-testid={`${testId}-reset`}>Send another</button>
  </div>
);
