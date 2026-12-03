import { useEffect, useState } from "react";
import axios from "axios";
import { API, authHeaders } from "@/lib/admin";

const BASE = [["created_at", "Received"], ["name", "Name"], ["mobile", "Mobile"], ["email", "Email"], ["service", "Service"]];
const COLS = {
  visits: [...BASE, ["visit_date", "Date"], ["visit_time", "Time"], ["visitors", "Visitors"], ["message", "Message"]],
  enquiries: [...BASE, ["message", "Message"]],
};

const cell = (r, k) => (k === "created_at" ? new Date(r[k]).toLocaleString("en-IN") : String(r[k] ?? ""));

export const AdminSubmissions = ({ onAuthError }) => {
  const [tab, setTab] = useState("visits");
  const [data, setData] = useState({ visits: [], enquiries: [] });

  useEffect(() => {
    const h = { headers: authHeaders() };
    Promise.all([axios.get(`${API}/admin/visits`, h), axios.get(`${API}/admin/enquiries`, h)])
      .then(([v, e]) => setData({ visits: Array.isArray(v.data) ? v.data : [], enquiries: Array.isArray(e.data) ? e.data : [] }))
      .catch((err) => { if (err?.response?.status === 401) onAuthError(); });
  }, [onAuthError]);

  const rows = data[tab];
  return (
    <section className="mb-10" data-testid="admin-submissions">
      <h2 className="font-serif text-2xl text-ink">Visit requests &amp; enquiries</h2>
      <div className="mt-4 flex gap-2">
        {[["visits", `Visit requests (${data.visits.length})`], ["enquiries", `Enquiries (${data.enquiries.length})`]].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} data-testid={`admin-tab-${k}`}
            className={`rounded-full px-5 py-2 font-nav text-sm font-medium ${tab === k ? "bg-navy text-white" : "border border-slate-200 bg-white text-navy"}`}>{l}</button>
        ))}
      </div>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-mist text-left text-xs uppercase tracking-wider text-slate-500"><tr>{COLS[tab].map(([k, l]) => <th key={k} className="whitespace-nowrap px-4 py-3">{l}</th>)}</tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={COLS[tab].length} className="px-4 py-8 text-center text-slate-500">Nothing yet.</td></tr>}
            {rows.map((r) => <tr key={r.id} className="border-t border-slate-100 align-top">{COLS[tab].map(([k]) => <td key={k} className="px-4 py-3 text-ink">{cell(r, k)}</td>)}</tr>)}
          </tbody>
        </table>
      </div>
    </section>
  );
};
