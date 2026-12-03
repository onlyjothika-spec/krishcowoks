import { useEffect, useState } from "react";
import axios from "axios";
import { PenLine, Quote, ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CONTACT } from "@/data/site";
import { Reveal, SectionHead } from "./Motion";
import { Stars } from "./Stars";
import { ReviewForm } from "./ReviewForm";

const ROLE_LABEL = { member: "Member", visitor: "Visitor" };

const ReviewCard = ({ r, i }) => (
  <Reveal delay={(i % 3) * 0.08} className="h-full">
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition-[box-shadow,border-color] duration-300 hover:border-gold/50 hover:shadow-[0_24px_50px_-30px_rgba(16,27,53,0.45)]" data-testid={`review-card-${i}`}>
      <div className="flex items-center justify-between">
        <Stars value={r.rating} />
        <Quote className="h-6 w-6 text-gold/50" />
      </div>
      <p className="mt-5 flex-1 text-[15px] leading-relaxed text-slate-700">&ldquo;{r.comment}&rdquo;</p>
      <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-navy font-serif text-lg text-gold">{r.name?.[0]?.toUpperCase() ?? "K"}</span>
        <span>
          <span className="block font-nav text-sm font-semibold text-ink">{r.name}</span>
          <span className="block text-[13px] text-slate-500">{ROLE_LABEL[r.role] ?? "Member"}</span>
        </span>
      </div>
    </article>
  </Reveal>
);

const Summary = ({ data, onWrite }) => (
  <div className="flex flex-col gap-6 rounded-3xl bg-navy p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-9" data-testid="reviews-summary">
    <div className="flex items-center gap-5">
      <span className="font-serif text-6xl leading-none text-gold" data-testid="reviews-average">{data.count ? data.average.toFixed(1) : "–"}</span>
      <span>
        <Stars value={data.average} size="h-5 w-5" />
        <span className="mt-2 block text-sm text-slate-300" data-testid="reviews-count">
          {data.count ? `Based on ${data.count} review${data.count > 1 ? "s" : ""}` : "No reviews yet — be the first"}
        </span>
      </span>
    </div>
    <div className="flex flex-col gap-3 sm:flex-row">
      <button onClick={onWrite} className="btn btn-gold justify-center" data-testid="write-review-btn"><PenLine className="h-4 w-4" /> Write a Review</button>
      {CONTACT.googleReviewUrl && (
        <a href={CONTACT.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light justify-center" data-testid="google-review-btn">
          Review us on Google <ExternalLink className="h-4 w-4" />
        </a>
      )}
    </div>
  </div>
);

export const Reviews = () => {
  const [data, setData] = useState({ items: [], count: 0, average: 0 });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const base = process.env.REACT_APP_BACKEND_URL;
    if (!base) return undefined;
    axios.get(`${base}/api/reviews`).then((res) => {
      const d = res.data;
      setData({ items: Array.isArray(d?.items) ? d.items : [], count: d?.count ?? 0, average: d?.average ?? 0 });
    }).catch(() => {});
    return undefined;
  }, []);

  return (
    <section id="reviews" className="bg-mist py-24 md:py-32" data-testid="reviews-section">
      <div className="container-x">
        <SectionHead eyebrow="Reviews" lines={["What Our Members", <em key="e" className="text-gold-deep">& Visitors Say.</em>]}
          text="Real feedback from people who work at Krish CoWorks and those who have visited our workspace." />
        <Reveal className="mt-12"><Summary data={data} onWrite={() => setOpen(true)} /></Reveal>
        {data.items.length > 0 && (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data.items.map((r, i) => <ReviewCard key={r.id} r={r} i={i} />)}
          </div>
        )}
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92vh] overflow-y-auto rounded-2xl sm:max-w-lg" data-lenis-prevent data-testid="review-dialog">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl text-ink">Share your experience</DialogTitle>
            <DialogDescription>Your review will be shown after approval by the Krish CoWorks team.</DialogDescription>
          </DialogHeader>
          <ReviewForm onDone={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    </section>
  );
};
