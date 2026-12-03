import { useState } from "react";
import axios from "axios";
import { Loader2, Lock } from "lucide-react";
import { API, apiError, setToken } from "@/lib/admin";
import { LogoMark } from "@/components/site/Logo";
import { inputCls } from "@/components/site/FormParts";

export const AdminLogin = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) { setError("Please enter your email and password"); return; }
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.post(`${API}/auth/login`, { email: email.trim(), password });
      setToken(data.token);
      onLogin(data.user);
    } catch (err) {
      setError(apiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-navy px-5 py-12">
      <form onSubmit={submit} noValidate className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl sm:p-10" data-testid="admin-login-form">
        <div className="flex items-center gap-3">
          <LogoMark className="h-12 w-12" />
          <div>
            <p className="font-serif text-2xl text-ink">Gallery Manager</p>
            <p className="text-sm text-slate-500">Krish CoWorks owner login</p>
          </div>
        </div>
        <label htmlFor="admin-email" className="mt-8 mb-2 block font-nav text-[12px] font-semibold uppercase tracking-[0.14em] text-navy/80">Email</label>
        <input id="admin-email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls(false)} data-testid="admin-email-input" />
        <label htmlFor="admin-password" className="mt-5 mb-2 block font-nav text-[12px] font-semibold uppercase tracking-[0.14em] text-navy/80">Password</label>
        <input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls(false)} data-testid="admin-password-input" />
        {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" data-testid="admin-login-error">{error}</p>}
        <button type="submit" disabled={loading} className="btn btn-gold mt-7 w-full justify-center py-4" data-testid="admin-login-submit">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />} Log In
        </button>
        <a href="/" className="mt-5 block text-center text-sm text-slate-500 hover:text-navy" data-testid="admin-back-to-site">← Back to website</a>
      </form>
    </div>
  );
};
