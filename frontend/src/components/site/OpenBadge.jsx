import { useEffect, useState } from "react";

const OPEN_MIN = 9 * 60 + 30;
const CLOSE_MIN = 18 * 60 + 30;

const isOpenNow = () => {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const mins = get("hour") * 60 + get("minute");
  return mins >= OPEN_MIN && mins < CLOSE_MIN;
};

export const OpenBadge = ({ dark = false, testId = "open-badge" }) => {
  const [open, setOpen] = useState(isOpenNow);
  useEffect(() => {
    const t = setInterval(() => setOpen(isOpenNow()), 60000);
    return () => clearInterval(t);
  }, []);
  const tone = open
    ? dark ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300" : "border-emerald-200 bg-emerald-50 text-emerald-700"
    : dark ? "border-rose-400/40 bg-rose-400/10 text-rose-300" : "border-rose-200 bg-rose-50 text-rose-700";
  return (
    <span data-testid={testId} data-open={open} className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-nav text-[12px] font-semibold ${tone}`}>
      <span className="relative flex h-2 w-2">
        {open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? "bg-emerald-500" : "bg-rose-500"}`} />
      </span>
      {open ? "Open now · until 6:30 PM" : "Closed · opens 9:30 AM"}
    </span>
  );
};
