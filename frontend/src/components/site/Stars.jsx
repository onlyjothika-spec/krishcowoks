import { useState } from "react";
import { Star } from "lucide-react";

export const Stars = ({ value, size = "h-4 w-4", className = "" }) => (
  <span className={`inline-flex gap-0.5 ${className}`} aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Star key={n} className={`${size} ${n <= Math.round(value) ? "fill-gold text-gold" : "fill-transparent text-slate-300"}`} strokeWidth={1.5} />
    ))}
  </span>
);

const LABELS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

export const StarPicker = ({ value, onChange, error }) => {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <div>
      <div className="flex items-center gap-1" role="radiogroup" aria-label="Your rating" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" role="radio" aria-checked={value === n} aria-label={`${n} star${n > 1 ? "s" : ""}`}
            onMouseEnter={() => setHover(n)} onClick={() => onChange(n)} data-testid={`review-star-${n}`}
            className="rounded-md p-1 transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
            <Star className={`h-8 w-8 ${n <= shown ? "fill-gold text-gold" : "fill-transparent text-slate-300"}`} strokeWidth={1.4} />
          </button>
        ))}
        <span className="ml-2 font-nav text-sm font-medium text-slate-600">{LABELS[shown]}</span>
      </div>
      {error && <p role="alert" data-testid="review-rating-error" className="mt-1.5 text-[13px] text-red-600">{error}</p>}
    </div>
  );
};
