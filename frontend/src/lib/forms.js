import { useEffect, useState } from "react";
import axios from "axios";

const MOBILE_RE = /^(?:\+?91)?[6-9]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const rules = {
  name: (v) => (!v.trim() ? "Please enter your name" : v.trim().length < 2 ? "Name looks too short" : ""),
  mobile: (v) => (!v.trim() ? "Please enter your mobile number" : !MOBILE_RE.test(v.replace(/[\s-]/g, "")) ? "Enter a valid 10-digit Indian mobile number" : ""),
  email: (v) => (!v.trim() ? "Please enter your email address" : !EMAIL_RE.test(v.trim()) ? "Enter a valid email address, e.g. name@example.com" : ""),
  service: (v) => (!v ? "Please choose a service" : ""),
};

export const todayISO = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

export function useForm(initial, validators, prefillTarget) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const on = (e) => {
      if (e.detail?.target !== prefillTarget) return;
      setValues((s) => ({ ...s, service: e.detail.service }));
      setErrors((er) => ({ ...er, service: "" }));
    };
    window.addEventListener("kc:prefill", on);
    return () => window.removeEventListener("kc:prefill", on);
  }, [prefillTarget]);

  const set = (k) => (e) => {
    const v = e.target.value;
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: validators[k]?.(v) || "" }));
  };
  const validate = () => {
    const er = {};
    Object.keys(validators).forEach((k) => {
      const m = validators[k](String(values[k] ?? ""));
      if (m) er[k] = m;
    });
    setErrors(er);
    return Object.keys(er).length === 0;
  };
  const reset = () => { setValues(initial); setErrors({}); };
  return { values, errors, set, validate, reset };
}

export async function postForm(path, payload) {
  const base = process.env.REACT_APP_BACKEND_URL;
  if (!base) throw new Error("Online submissions are not set up yet. Please call or WhatsApp us.");
  const res = await axios.post(`${base}/api${path}`, payload);
  return res.data;
}

export const errorText = (e) => {
  const d = e?.response?.data?.detail;
  if (typeof d === "string") return d;
  if (Array.isArray(d) && d[0]?.msg) return String(d[0].msg).replace(/^Value error, /, "");
  return e?.message && !e?.response ? e.message : "Something went wrong. Please try again.";
};
