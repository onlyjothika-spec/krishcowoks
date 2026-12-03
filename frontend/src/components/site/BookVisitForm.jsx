import { useState } from "react";
import { toast } from "sonner";
import { rules, useForm, postForm, errorText, todayISO } from "@/lib/forms";
import { Field, TextInput, ServiceSelect, SubmitButton, SuccessPanel, inputCls, waMessage } from "./FormParts";

const INITIAL = { name: "", mobile: "", email: "", service: "", visit_date: "", visit_time: "", visitors: "1", message: "" };

const VISIT_RULES = {
  ...rules,
  visit_date: (v) => (!v ? "Please choose a visit date" : v < todayISO() ? "Visit date cannot be in the past" : ""),
  visit_time: (v) => (!v ? "Please choose a visit time" : ""),
  visitors: (v) => (!v ? "Please enter number of visitors" : !/^\d+$/.test(v) || +v < 1 || +v > 50 ? "Enter a number between 1 and 50" : ""),
};

export const BookVisitForm = () => {
  const form = useForm(INITIAL, VISIT_RULES, "book-visit");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.validate()) { toast.error("Please fix the highlighted fields."); return; }
    setLoading(true);
    try {
      await postForm("/visits", { ...form.values, visitors: Number(form.values.visitors) });
      const v = form.values;
      setDone({
        name: v.name.trim(), mobile: v.mobile.trim(),
        wa: waMessage("New Visit Request", [["Name", v.name.trim()], ["Mobile", v.mobile.trim()], ["Email", v.email.trim()], ["Service", v.service],
          ["Visit Date", v.visit_date], ["Visit Time", v.visit_time], ["Visitors", v.visitors], ["Message", v.message.trim()]]),
      });
      form.reset();
      toast.success("Visit request received.");
    } catch (err) {
      toast.error(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <SuccessPanel title="Visit request received." onReset={() => setDone(null)} testId="visit-success" waText={done.wa}>
        Thank you, {done.name}. Your visit is not confirmed yet — our team will contact you on {done.mobile} to confirm the date and time.
      </SuccessPanel>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2" data-testid="book-visit-form">
      <Field id="visit-name" label="Full Name" required error={form.errors.name} className="sm:col-span-2">
        <TextInput id="visit-name" form={form} name="name" autoComplete="name" placeholder="Your full name" />
      </Field>
      <Field id="visit-mobile" label="Mobile Number" required error={form.errors.mobile}>
        <TextInput id="visit-mobile" form={form} name="mobile" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" />
      </Field>
      <Field id="visit-email" label="Email Address" required error={form.errors.email}>
        <TextInput id="visit-email" form={form} name="email" type="email" autoComplete="email" placeholder="you@example.com" />
      </Field>
      <Field id="visit-service" label="Interested Service" required error={form.errors.service} className="sm:col-span-2">
        <ServiceSelect id="visit-service" form={form} />
      </Field>
      <Field id="visit-date" label="Visit Date" required error={form.errors.visit_date}>
        <TextInput id="visit-date" form={form} name="visit_date" type="date" min={todayISO()} />
      </Field>
      <Field id="visit-time" label="Visit Time" required error={form.errors.visit_time}>
        <TextInput id="visit-time" form={form} name="visit_time" type="time" />
      </Field>
      <Field id="visit-visitors" label="Number of Visitors" required error={form.errors.visitors} className="sm:col-span-2">
        <TextInput id="visit-visitors" form={form} name="visitors" type="number" min={1} max={50} inputMode="numeric" />
      </Field>
      <Field id="visit-message" label="Message" className="sm:col-span-2">
        <textarea id="visit-message" rows={3} value={form.values.message} onChange={form.set("message")} maxLength={1500}
          className={`${inputCls(false)} resize-none`} placeholder="Anything we should know before your visit?" data-testid="visit-message-input" />
      </Field>
      <div className="sm:col-span-2">
        <SubmitButton loading={loading} testId="book-visit-form-submit">Book My Visit</SubmitButton>
      </div>
    </form>
  );
};
