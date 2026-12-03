import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { LogOut, ExternalLink } from "lucide-react";
import { API, authHeaders, fetchGallery, getToken, setToken } from "@/lib/admin";
import { LogoMark } from "@/components/site/Logo";
import { AdminLogin } from "./AdminLogin";
import { AdminUploader } from "./AdminUploader";
import { AdminPhotoGrid } from "./AdminPhotoGrid";
import { ChangePassword } from "./ChangePassword";
import { AdminReviews } from "./AdminReviews";
import { AdminSubmissions } from "./AdminSubmissions";

export default function AdminPage() {
  const [user, setUser] = useState(getToken() ? null : false);
  const [photos, setPhotos] = useState([]);

  const logout = useCallback(() => { setToken(null); setUser(false); }, []);
  const load = useCallback(() => { fetchGallery().then(setPhotos).catch(() => {}); }, []);

  useEffect(() => {
    if (!getToken()) return undefined;
    axios.get(`${API}/auth/me`, { headers: authHeaders() }).then((r) => setUser(r.data)).catch(logout);
    return undefined;
  }, [logout]);

  useEffect(() => {
    if (user) load();
    return undefined;
  }, [user, load]);

  if (user === null) return <div className="grid min-h-screen place-items-center bg-navy text-slate-300">Loading…</div>;
  if (user === false) return <AdminLogin onLogin={setUser} />;

  return (
    <div className="min-h-screen bg-mist" data-testid="admin-dashboard">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-3"><LogoMark className="h-10 w-10" /><span className="font-serif text-lg text-ink">Gallery Manager</span></div>
          <div className="flex items-center gap-2">
            <a href="/#gallery" target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark hidden px-4 py-2.5 sm:inline-flex" data-testid="admin-view-site">View site <ExternalLink className="h-4 w-4" /></a>
            <button onClick={logout} className="btn btn-navy px-4 py-2.5" data-testid="admin-logout"><LogOut className="h-4 w-4" /> Log out</button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-10">
        <AdminSubmissions onAuthError={logout} />
        <AdminUploader onUploaded={load} onAuthError={logout} />
        <AdminPhotoGrid photos={photos} onChanged={load} onAuthError={logout} />
        <AdminReviews onAuthError={logout} />
        <ChangePassword onAuthError={logout} />
      </main>
    </div>
  );
}
