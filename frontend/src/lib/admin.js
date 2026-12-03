import axios from "axios";

const KEY = "kc_admin_token";
export const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const getToken = () => sessionStorage.getItem(KEY);
export const setToken = (t) => (t ? sessionStorage.setItem(KEY, t) : sessionStorage.removeItem(KEY));
export const authHeaders = () => ({ Authorization: `Bearer ${getToken()}` });

export const apiError = (e) => {
  const d = e?.response?.data?.detail;
  if (typeof d === "string") return d;
  if (Array.isArray(d)) return d.map((x) => x?.msg).filter(Boolean).join(" ").replace(/^Value error, /, "");
  return "Something went wrong. Please try again.";
};

export const photoUrl = (id) => `${API}/gallery/file/${id}`;

export const fetchGallery = async () => {
  if (!process.env.REACT_APP_BACKEND_URL) return [];
  const res = await axios.get(`${API}/gallery`);
  return Array.isArray(res.data?.items) ? res.data.items : [];
};
