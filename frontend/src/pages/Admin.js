import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { Loader2, LogOut } from "lucide-react";
import { Logo } from "../components/site/Logo";
import { inputCls } from "../components/site/FormField";
import { apiError } from "../lib/scroll";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const http = axios.create({ baseURL: API, withCredentials: true });

const Login = ({ onDone }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr("");
    try { await http.post("/auth/login", { email, password }); onDone(); } catch (x) { setErr(apiError(x)); } finally { setBusy(false); }
  };
  return (
    <form onSubmit={submit} className="mx-auto mt-24 w-full max-w-sm rounded-3xl bg-white p-8 shadow-xl border border-navy/10" data-testid="admin-login-form">
      <Logo />
      <h1 className="mt-8 font-display text-2xl text-navy">Admin sign in</h1>
      <input className={`${inputCls()} mt-6`} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} data-testid="admin-email-input" />
      <input className={`${inputCls()} mt-3`} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} data-testid="admin-password-input" />
      {err && <p className="mt-3 text-sm text-red-600" data-testid="admin-login-error">{err}</p>}
      <button className="btn-navy mt-6 w-full py-3 text-sm" disabled={busy} data-testid="admin-login-btn">{busy && <Loader2 size={15} className="animate-spin" />}Sign in</button>
    </form>
  );
};

const Table = ({ rows, cols }) => (
  <div className="overflow-x-auto rounded-2xl border border-navy/10 bg-white">
    <table className="w-full text-sm">
      <thead className="bg-[#F5F5F5] text-left text-xs uppercase tracking-wider text-slate-500"><tr>{cols.map(([k, l]) => <th key={k} className="px-4 py-3 whitespace-nowrap">{l}</th>)}</tr></thead>
      <tbody>
        {rows.length === 0 && <tr><td colSpan={cols.length} className="px-4 py-10 text-center text-slate-500">No submissions yet.</td></tr>}
        {rows.map((r) => <tr key={r.id} className="border-t border-navy/5 align-top">{cols.map(([k]) => <td key={k} className="px-4 py-3 text-navy">{k === "created_at" ? new Date(r[k]).toLocaleString() : String(r[k] ?? "")}</td>)}</tr>)}
      </tbody>
    </table>
  </div>
);

const BASE = [["created_at", "Received"], ["name", "Name"], ["mobile", "Mobile"], ["email", "Email"], ["service", "Service"]];

export default function Admin() {
  const [auth, setAuth] = useState(null);
  const [tab, setTab] = useState("visits");
  const [data, setData] = useState({ enquiries: [], visits: [] });

  const load = useCallback(async () => {
    try {
      await http.get("/auth/me");
      const [e, v] = await Promise.all([http.get("/admin/enquiries"), http.get("/admin/visits")]);
      setData({ enquiries: Array.isArray(e.data) ? e.data : [], visits: Array.isArray(v.data) ? v.data : [] });
      setAuth(true);
    } catch { setAuth(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const logout = async () => { await http.post("/auth/logout"); setAuth(false); };

  if (auth === null) return <div className="grid min-h-screen place-items-center"><Loader2 className="animate-spin text-gold" /></div>;
  if (!auth) return <div className="min-h-screen bg-[#F5F5F5] px-4 font-sans"><Login onDone={load} /></div>;

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans" data-testid="admin-dashboard">
      <header className="flex items-center justify-between bg-white px-5 sm:px-8 py-4 border-b border-navy/10">
        <Logo />
        <button onClick={logout} className="btn-outline px-4 py-2 text-xs" data-testid="admin-logout-btn"><LogOut size={14} /> Log out</button>
      </header>
      <main className="mx-auto max-w-7xl px-5 sm:px-8 py-10">
        <h1 className="font-display text-3xl text-navy">Submissions</h1>
        <div className="mt-6 flex gap-2">
          {[["visits", `Visit requests (${data.visits.length})`], ["enquiries", `Enquiries (${data.enquiries.length})`]].map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`rounded-full px-5 py-2 text-sm font-medium ${tab === k ? "bg-navy text-white" : "bg-white text-navy border border-navy/10"}`} data-testid={`admin-tab-${k}`}>{l}</button>
          ))}
        </div>
        <div className="mt-6">
          {tab === "visits"
            ? <Table rows={data.visits} cols={[...BASE, ["visit_date", "Date"], ["visit_time", "Time"], ["visitors", "Visitors"], ["message", "Message"]]} />
            : <Table rows={data.enquiries} cols={[...BASE, ["message", "Message"]]} />}
        </div>
      </main>
    </div>
  );
}
