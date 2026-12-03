import { LOGO_FULL, LOGO_MARK } from "@/data/site";

export const LogoMark = ({ className = "h-12 w-12" }) => (
  <img src={LOGO_MARK} alt="" aria-hidden="true" className={`${className} rounded-xl bg-[#111] object-cover ring-1 ring-gold/40`} />
);

export const Logo = ({ light = false }) => {
  if (light) {
    return <img src={LOGO_FULL} alt="Krish Co Works – Work • Connect • Grow" className="h-40 w-40 rounded-2xl object-cover ring-1 ring-gold/30" data-testid="brand-logo-full" />;
  }
  return (
    <span className="flex items-center gap-3" data-testid="brand-logo">
      <LogoMark />
      <span className="flex flex-col leading-none text-left">
        <span className="font-serif text-[20px] font-bold tracking-[0.08em] text-ink">KRISH</span>
        <span className="mt-1 font-serif text-[11px] font-semibold tracking-[0.3em] text-gold-deep">CO WORKS</span>
      </span>
    </span>
  );
};
