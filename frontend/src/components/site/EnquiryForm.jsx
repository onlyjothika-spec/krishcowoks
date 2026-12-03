import { useState } from "react";
import { toast } from "sonner";
import { rules, useForm, postForm, errorText } from "@/lib/forms";
import { Field, TextInput, ServiceSelect, SubmitButton, SuccessPanel, inputCls, waMessage } from "./FormParts";

const INITIAL = { name: "", mobile: "", email: "", service: "", message: "" };

export const EnquiryForm = () => {
  const form = useForm(INITIAL, rules, "contact");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.validate()) { toast.error("Please fix the highlighted fields."); return; }
    setLoading(true);
    try {
      await postForm("/enquiries", form.values);
      const v = form.values;
      setDone({
        name: v.name.trim(),
        wa: waMessage("New Enquiry", [["Name", v.name.trim()], ["Mobile", v.mobile.trim()], ["Email", v.email.trim()], ["Service", v.service], ["Message", v.message.trim()]]),
      });
      form.reset();
      toast.success("Enquiry sent. Our team will get in touch soon.");
    } catch (err) {
      toast.error(errorText(err));
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <SuccessPanel title={`Thank you, ${done.name}.`} onReset={() => setDone(null)} testId="enquiry-success" waText={done.wa}>
        Your enquiry has reached the Krish CoWorks team. We'll get back to you soon to help you explore the right workspace.
      </SuccessPanel>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2" data-testid="contact-form">
      <Field id="enq-name" label="Name" required error={form.errors.name} className="sm:col-span-2">
        <TextInput id="enq-name" form={form} name="name" autoComplete="name" placeholder="Your full name" />
      </Field>
      <Field id="enq-mobile" label="Mobile Number" required error={form.errors.mobile}>
        <TextInput id="enq-mobile" form={form} name="mobile" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" />
      </Field>
      <Field id="enq-email" label="Email Address" required error={form.errors.email}>
        <TextInput id="enq-email" form={form} name="email" type="email" autoComplete="email" placeholder="you@example.com" />
      </Field>
      <Field id="enq-service" label="Interested Service" required error={form.errors.service} className="sm:col-span-2">
        <ServiceSelect id="enq-service" form={form} />
      </Field>
      <Field id="enq-message" label="Message" className="sm:col-span-2">
        <textarea id="enq-message" rows={4} value={form.values.message} onChange={form.set("message")} maxLength={1500}
          className={`${inputCls(false)} resize-none`} placeholder="Tell us what you're looking for" data-testid="enq-message-input" />
      </Field>
      <div className="sm:col-span-2">
        <SubmitButton loading={loading} testId="contact-form-submit">Send Enquiry</SubmitButton>
      </div>
    </form>
  );
};
