"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

type FormState = {
  name: string;
  company: string;
  phone: string;
  email: string;
  brief: string;
  package: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = {
  name: "",
  company: "",
  phone: "",
  email: "",
  brief: "",
  package: "",
};

const PACKAGE_OPTIONS = [
  "Platinum / Prime",
  "Premium",
  "Standard",
  "Basic",
  "Not Sure",
];

function validate(form: FormState): FormErrors {
  const e: FormErrors = {};
  if (!form.name.trim()) e.name = "Please enter your full name";
  if (!form.company.trim()) e.company = "Please enter your company name";
  if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 7)
    e.phone = "Enter a valid phone number";
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    e.email = "Enter a valid email";
  if (!form.brief.trim() || form.brief.trim().length < 12)
    e.brief = "Tell us a little about your campaign (min. 12 chars)";
  return e;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const set =
    (k: keyof FormState) =>
    (ev: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const v = ev.target.value;
      setForm((f) => ({ ...f, [k]: v }));
      if (errors[k]) {
        setErrors((er) => {
          const n = { ...er };
          delete n[k];
          return n;
        });
      }
    };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 1100);
  };

  if (sent) {
    return (
      <div className="py-12 text-center">
        <div className="w-16 h-16 mx-auto rounded-full grid place-items-center bg-[#EDB347] text-black text-3xl font-serif">
          ✓
        </div>
        <h3 className="mt-6 font-serif text-[32px] md:text-[40px] leading-tight">
          Inquiry sent.
        </h3>
        <p className="mt-4 text-white/65 max-w-md mx-auto">
          Thanks {form.name.split(" ")[0]} — we&apos;ll be in touch within one
          business day with a tailored package for{" "}
          {form.company || "your brand"}.
        </p>
        <button
          onClick={() => {
            setSent(false);
            setForm(EMPTY);
          }}
          className="mt-8 text-[#EDB347] hover:text-white text-sm tracking-wide transition-colors"
        >
          Send another inquiry →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="eyebrow mb-2 flex items-center gap-2">
            <span className="dot" />
            <span>Inquiry Form</span>
          </div>
          <h2 className="font-serif text-[28px] md:text-[34px] leading-tight">
            Tell us about your campaign.
          </h2>
        </div>
        <div className="hidden md:block text-right text-[11px] tracking-[0.22em] uppercase text-white/40">
          Avg. reply
          <br />
          <span className="text-[#EDB347] not-italic font-semibold">
            within 1 day
          </span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="field-label">Full Name *</label>
          <input
            type="text"
            className="field"
            value={form.name}
            onChange={set("name")}
            placeholder="Jane Wanjiru"
          />
          {errors.name && <div className="field-err">{errors.name}</div>}
        </div>
        <div>
          <label className="field-label">Company / Business *</label>
          <input
            type="text"
            className="field"
            value={form.company}
            onChange={set("company")}
            placeholder="Acme Co."
          />
          {errors.company && <div className="field-err">{errors.company}</div>}
        </div>
        <div>
          <label className="field-label">Phone Number *</label>
          <input
            type="tel"
            className="field"
            value={form.phone}
            onChange={set("phone")}
            placeholder="+254 ..."
          />
          {errors.phone && <div className="field-err">{errors.phone}</div>}
        </div>
        <div>
          <label className="field-label">Email Address *</label>
          <input
            type="email"
            className="field"
            value={form.email}
            onChange={set("email")}
            placeholder="you@company.co.ke"
          />
          {errors.email && <div className="field-err">{errors.email}</div>}
        </div>
      </div>

      <div className="mt-5">
        <label className="field-label">Preferred Package</label>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {PACKAGE_OPTIONS.map((p) => (
            <button
              type="button"
              key={p}
              onClick={() =>
                setForm((f) => ({ ...f, package: p === form.package ? "" : p }))
              }
              className={
                "rounded-full px-3 py-2.5 text-[12px] font-medium border transition-colors " +
                (form.package === p
                  ? "bg-[#EDB347] text-black border-[#EDB347]"
                  : "border-white/15 text-white/75 hover:border-[#EDB347]/60 hover:text-white")
              }
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <label className="field-label">Campaign Brief *</label>
        <textarea
          rows={5}
          className="field resize-none"
          value={form.brief}
          onChange={set("brief")}
          placeholder="Tell us about your product, campaign goal, and preferred duration."
        />
        {errors.brief && <div className="field-err">{errors.brief}</div>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-8 btn-gold rounded-full px-7 py-4 text-[14px] font-semibold disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Send Inquiry →"}
      </button>

      <div className="mt-5 text-[12.5px] text-white/40 leading-relaxed max-w-md">
        By submitting, you agree to be contacted by Kwetu Connect Advertising
        regarding your inquiry. No spam.
      </div>
    </form>
  );
}
