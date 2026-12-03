export const Logo = ({ dark = false, testId = "brand-logo" }) => (
  <span data-testid={testId} className="flex items-center gap-3 select-none">
    <img src="/logo-mark.png" alt="Krish CoWorks logo" width="48" height="48" className="h-11 w-11 sm:h-12 sm:w-12 rounded-lg object-contain bg-black shadow-sm" />
    <span className="flex flex-col leading-none">
      <span className={`font-display text-[1.3rem] font-bold tracking-[0.08em] ${dark ? "text-white" : "text-navy"}`}>
        KRISH <span className="text-gold font-semibold tracking-[0.12em]">CO WORKS</span>
      </span>
      <span className={`mt-1 text-[9.5px] font-medium tracking-[0.32em] ${dark ? "text-zinc-300" : "text-slate-500"}`}>WORK • CONNECT • GROW</span>
    </span>
  </span>
);
