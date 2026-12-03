import { SERVICE_OPTIONS } from "../../data/site";

export const Field = ({ id, label, error, required, dark, children }) => (
  <div className="flex flex-col">
    <label htmlFor={id} className={`mb-1.5 text-[12.5px] font-medium tracking-wide ${dark ? "text-zinc-200" : "text-navy"}`}>
      {label}{required && <span className="text-gold-deep"> *</span>}
    </label>
    {children}
    {error && <p className="mt-1.5 text-xs text-red-600" role="alert" data-testid={`${id}-error`}>{error}</p>}
  </div>
);

export const inputCls = (err) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-400 outline-none transition-[border-color,box-shadow] duration-300 focus:border-gold focus:ring-4 focus:ring-gold/15 ${err ? "border-red-400" : "border-navy/15"}`;

export const ServiceSelect = ({ id, value, onChange, error }) => (
  <select id={id} value={value} onChange={onChange} className={inputCls(error)} data-testid={`${id}-select`} aria-invalid={!!error}>
    <option value="">Select a service</option>
    {SERVICE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
  </select>
);
