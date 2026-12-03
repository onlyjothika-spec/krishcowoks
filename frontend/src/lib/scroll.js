export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
};

export const navClick = (id) => (e) => {
  e.preventDefault();
  scrollToId(id);
};

const MOBILE_RE = /^(\+?91[\s-]?)?[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const validateContact = (v, extra = false) => {
  const e = {};
  if (!v.name?.trim() || v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!v.mobile?.trim()) e.mobile = "Mobile number is required.";
  else if (!MOBILE_RE.test(v.mobile.replace(/\s/g, ""))) e.mobile = "Enter a valid 10-digit Indian mobile number.";
  if (!v.email?.trim()) e.email = "Email address is required.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email address (e.g. name@domain.com).";
  if (!v.service) e.service = "Please choose a service.";
  if (extra) {
    const today = new Date().toISOString().slice(0, 10);
    if (!v.visit_date) e.visit_date = "Choose a visit date.";
    else if (v.visit_date < today) e.visit_date = "Visit date cannot be in the past.";
    if (!v.visit_time) e.visit_time = "Choose a visit time.";
    const n = Number(v.visitors);
    if (!v.visitors || n < 1 || n > 20) e.visitors = "Enter between 1 and 20 visitors.";
  }
  return e;
};

export const apiError = (err) => {
  const d = err?.response?.data?.detail;
  if (typeof d === "string") return d;
  if (Array.isArray(d)) return d.map((x) => x?.msg).filter(Boolean).join(" ");
  return "Something went wrong. Please try again.";
};
