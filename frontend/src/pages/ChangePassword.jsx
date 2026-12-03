import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { API, apiError, authHeaders } from "@/lib/admin";
import { inputCls } from "@/components/site/FormParts";

export const ChangePassword = ({ onAuthError }) => {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (next.length < 8) { toast.error("New password must be at least 8 characters"); return; }
    setBusy(true);
    try {
      await axios.post(`${API}/auth/change-password`, { current_password: current, new_password: next }, { headers: authHeaders() });
      toast.success("Password changed");
      setCurrent("");
      setNext("");
    } catch (err) {
      if (err?.response?.status === 401) onAuthError();
      else toast.error(apiError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8" data-testid="admin-change-password">
      <h2 className="font-serif text-2xl text-ink">Change password</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <input type="password" placeholder="Current password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} className={inputCls(false)} data-testid="admin-current-password" />
        <input type="password" placeholder="New password (min 8)" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} className={inputCls(false)} data-testid="admin-new-password" />
      </div>
      <button type="submit" disabled={busy} className="btn btn-navy mt-5" data-testid="admin-change-password-submit">Update password</button>
    </form>
  );
};
