import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Check, EyeOff, Trash2 } from "lucide-react";
import { API, apiError, authHeaders } from "@/lib/admin";
import { Stars } from "@/components/site/Stars";

const ReviewRow = ({ r, onSet }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5" data-testid={`admin-review-${r.id}`}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3"><Stars value={r.rating} /><span className="font-nav text-sm font-semibold text-ink">{r.name}</span><span className="text-xs text-slate-500">{r.role === "visitor" ? "Visitor" : "Member"}</span></div>
      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${r.status === "approved" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{r.status === "approved" ? "Shown on website" : "Waiting for approval"}</span>
    </div>
    <p className="mt-3 text-sm text-slate-700">{r.comment}</p>
    <div className="mt-4 flex gap-2">
      {r.status !== "approved"
        ? <button onClick={() => onSet(r.id, "approved")} className="btn btn-gold px-4 py-2" data-testid={`admin-review-approve-${r.id}`}><Check className="h-4 w-4" /> Approve</button>
        : <button onClick={() => onSet(r.id, "pending")} className="btn btn-outline-dark px-4 py-2" data-testid={`admin-review-hide-${r.id}`}><EyeOff className="h-4 w-4" /> Hide</button>}
      <button onClick={() => window.confirm("Remove this review?") && onSet(r.id, "removed")} className="btn border border-red-200 px-4 py-2 text-red-600 hover:bg-red-50" data-testid={`admin-review-remove-${r.id}`}><Trash2 className="h-4 w-4" /> Remove</button>
    </div>
  </div>
);

export const AdminReviews = ({ onAuthError }) => {
  const [items, setItems] = useState([]);
  const load = useCallback(() => {
    axios.get(`${API}/admin/reviews`, { headers: authHeaders() })
      .then((r) => setItems(Array.isArray(r.data) ? r.data : []))
      .catch((e) => { if (e?.response?.status === 401) onAuthError(); });
  }, [onAuthError]);
  useEffect(() => { load(); }, [load]);

  const onSet = async (id, status) => {
    const body = new FormData();
    body.append("status", status);
    try { await axios.patch(`${API}/admin/reviews/${id}`, body, { headers: authHeaders() }); load(); }
    catch (e) { if (e?.response?.status === 401) onAuthError(); else toast.error(apiError(e)); }
  };

  return (
    <section className="mt-10" data-testid="admin-reviews">
      <h2 className="font-serif text-2xl text-ink">Reviews <span className="text-slate-400">({items.length})</span></h2>
      {items.length === 0
        ? <p className="mt-3 rounded-2xl bg-white p-6 text-sm text-slate-600">No reviews yet.</p>
        : <div className="mt-5 grid gap-4">{items.map((r) => <ReviewRow key={r.id} r={r} onSet={onSet} />)}</div>}
    </section>
  );
};
