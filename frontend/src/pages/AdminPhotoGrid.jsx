import axios from "axios";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { API, apiError, authHeaders, photoUrl } from "@/lib/admin";
import { GALLERY_CATEGORIES } from "@/data/site";

const PhotoTile = ({ p, onChanged, onAuthError }) => {
  const call = async (fn, okMsg) => {
    try {
      await fn();
      toast.success(okMsg);
      onChanged();
    } catch (err) {
      if (err?.response?.status === 401) onAuthError();
      else toast.error(apiError(err));
    }
  };
  const move = (category) => {
    const body = new FormData();
    body.append("category", category);
    call(() => axios.patch(`${API}/admin/gallery/${p.id}`, body, { headers: authHeaders() }), `Moved to ${category}`);
  };
  const remove = () => {
    if (!window.confirm("Remove this photo from the website?")) return;
    call(() => axios.delete(`${API}/admin/gallery/${p.id}`, { headers: authHeaders() }), "Photo removed");
  };
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white" data-testid={`admin-photo-${p.id}`}>
      <img src={photoUrl(p.id)} alt={p.category} loading="lazy" className="aspect-[4/3] w-full object-cover" />
      <div className="flex items-center gap-2 p-3">
        <select value={p.category} onChange={(e) => move(e.target.value)} aria-label="Photo section"
          className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm" data-testid={`admin-photo-category-${p.id}`}>
          {GALLERY_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button onClick={remove} aria-label="Remove photo" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50" data-testid={`admin-photo-delete-${p.id}`}>
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export const AdminPhotoGrid = ({ photos, onChanged, onAuthError }) => (
  <div className="mt-10" data-testid="admin-photo-grid">
    <h2 className="font-serif text-2xl text-ink">Photos on the website <span className="text-slate-400">({photos.length})</span></h2>
    {photos.length === 0 ? (
      <p className="mt-3 rounded-2xl bg-white p-6 text-sm text-slate-600" data-testid="admin-photo-empty">
        No photos uploaded yet. Until you add your first photo, the website gallery shows sample photos.
      </p>
    ) : (
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((p) => <PhotoTile key={p.id} p={p} onChanged={onChanged} onAuthError={onAuthError} />)}
      </div>
    )}
  </div>
);
