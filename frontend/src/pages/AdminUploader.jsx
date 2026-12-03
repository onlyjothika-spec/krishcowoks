import { useRef, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { ImagePlus, Loader2 } from "lucide-react";
import { API, apiError, authHeaders } from "@/lib/admin";
import { GALLERY_CATEGORIES } from "@/data/site";
import { inputCls } from "@/components/site/FormParts";

export const AdminUploader = ({ onUploaded, onAuthError }) => {
  const [category, setCategory] = useState(GALLERY_CATEGORIES[0]);
  const [progress, setProgress] = useState(null);
  const inputRef = useRef(null);

  const upload = async (files) => {
    const list = Array.from(files || []);
    if (!list.length) return;
    let done = 0;
    let failed = 0;
    setProgress({ done, total: list.length });
    for (const file of list) {
      const body = new FormData();
      body.append("file", file);
      body.append("category", category);
      try {
        await axios.post(`${API}/admin/gallery`, body, { headers: authHeaders() });
      } catch (err) {
        if (err?.response?.status === 401) { onAuthError(); return; }
        failed += 1;
        toast.error(`${file.name}: ${apiError(err)}`);
      }
      done += 1;
      setProgress({ done, total: list.length });
    }
    setProgress(null);
    if (inputRef.current) inputRef.current.value = "";
    if (done - failed > 0) toast.success(`${done - failed} photo${done - failed > 1 ? "s" : ""} added to ${category}`);
    onUploaded();
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8" data-testid="admin-uploader">
      <h2 className="font-serif text-2xl text-ink">Add photos</h2>
      <p className="mt-1 text-sm text-slate-600">Choose a section, then pick one or more photos from your phone.</p>
      <label htmlFor="upload-category" className="mt-6 mb-2 block font-nav text-[12px] font-semibold uppercase tracking-[0.14em] text-navy/80">Section</label>
      <select id="upload-category" value={category} onChange={(e) => setCategory(e.target.value)} className={inputCls(false)} data-testid="admin-upload-category">
        {GALLERY_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => upload(e.target.files)} data-testid="admin-upload-input" />
      <button type="button" disabled={!!progress} onClick={() => inputRef.current?.click()}
        className="mt-5 flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-gold/60 bg-gold/5 px-6 py-10 text-navy transition-colors duration-300 hover:bg-gold/10 disabled:opacity-70"
        data-testid="admin-upload-btn">
        {progress ? <Loader2 className="h-8 w-8 animate-spin text-gold-deep" /> : <ImagePlus className="h-8 w-8 text-gold-deep" />}
        <span className="font-nav text-sm font-semibold">
          {progress ? `Uploading ${progress.done} of ${progress.total}…` : "Tap to choose photos"}
        </span>
        <span className="text-xs text-slate-500">JPG, PNG or WEBP · up to 15 MB each</span>
      </button>
    </div>
  );
};
