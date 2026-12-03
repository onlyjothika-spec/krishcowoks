import { useState } from "react";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";
import { useForm, postForm, errorText } from "@/lib/forms";
import { Field, TextInput, SubmitButton, inputCls } from "./FormParts";
import { StarPicker } from "./Stars";

const INITIAL = { name: "", role: "member", rating: 0, comment: "" };
const RULES = {
  name: (v) => (!v.trim() ? "Please enter your name" : v.trim().length < 2 ? "Name looks too short" : ""),
  rating: (v) => (!Number(v) ? "Please choose a star rating" : ""),
  comment: (v) => (!v.trim() ? "Please write a few words" : v.trim().length < 10 ? "Please write at least 10 characters" : ""),
};
const ROLES = [
  { id: "member", label: "I work here" },
  { id: "visitor", label: "I visited" },
];

export const ReviewForm = ({ onDone }) => {
  const form = useForm(INITIAL, RULES, "review");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.validate()) return;
    setLoading(true);
    try {
      await postForm("/reviews", { ...form.values, name: form.values.name.trim(), comment: form.values.comment.trim() });
      setSent(true);
      form.reset();
    } catch (err) {
      toast.error(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="flex flex-col items-start py-4" role="status" data-testid="review-success">
        <CheckCircle2 className="h-9 w-9 text-emerald-600" />
        <h3 className="mt-4 font-serif text-2xl text-ink">Thank you for your review!</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-600">It will appear on the website once the Krish CoWorks team approves it.</p>
        <button type="button" onClick={onDone} className="btn btn-navy mt-6" data-testid="review-success-close">Close</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5" data-testid="review-form">
      <div>
        <span className="mb-2 block font-nav text-[12px] font-semibold uppercase tracking-[0.14em] text-navy/80">Your rating <span className="text-red-500">*</span></span>
        <StarPicker value={form.values.rating} error={form.errors.rating} onChange={(n) => form.set("rating")({ target: { value: n } })} />
      </div>
      <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Who are you">
        {ROLES.map((r) => (
          <button key={r.id} type="button" role="radio" aria-checked={form.values.role === r.id} data-testid={`review-role-${r.id}`}
            onClick={() => form.set("role")({ target: { value: r.id } })}
            className={`rounded-xl border px-3 py-3 font-nav text-sm font-medium transition-colors duration-200 ${form.values.role === r.id ? "border-gold bg-gold/10 text-navy" : "border-slate-200 text-slate-600 hover:border-gold/60"}`}>
            {r.label}
          </button>
        ))}
      </div>
      <Field id="review-name" label="Your Name" required error={form.errors.name}>
        <TextInput id="review-name" form={form} name="name" autoComplete="name" placeholder="Your name" maxLength={60} />
      </Field>
      <Field id="review-comment" label="Your Review" required error={form.errors.comment}>
        <textarea id="review-comment" rows={4} value={form.values.comment} onChange={form.set("comment")} maxLength={600}
          className={`${inputCls(form.errors.comment)} resize-none`} placeholder="How was your experience at Krish CoWorks?" data-testid="review-comment-input" />
      </Field>
      <SubmitButton loading={loading} testId="review-form-submit">Submit Review</SubmitButton>
    </form>
  );
};
