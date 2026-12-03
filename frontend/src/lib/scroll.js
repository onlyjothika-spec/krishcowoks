let lenis = null;

export const setLenis = (instance) => { lenis = instance; };
export const getLenis = () => lenis;

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: id === "home" ? -200 : -76, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
};

export const prefillService = (service, target) => {
  window.dispatchEvent(new CustomEvent("kc:prefill", { detail: { service, target } }));
  scrollToId(target);
};
