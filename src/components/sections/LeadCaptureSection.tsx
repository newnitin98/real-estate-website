"use client";

import { useState } from "react";
import { contactOptions } from "@/lib/site-data";

const interestOptions = ["Buying", "Selling", "Renting", "Investment", "General Inquiry"];
const locationOptions = ["Playa del Carmen", "Tulum", "Riviera Maya", "Open to All"];
const budgetOptions = [
  "Under $150k",
  "$150k-$300k",
  "$300k-$600k",
  "$600k+",
  "Renting",
];

export function LeadCaptureSection() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    // Optional production env var: when present, the form posts to Formspree.
    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

    try {
      if (formspreeId) {
        const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          body: formData,
        });

        if (!response.ok) {
          throw new Error("Formspree submission failed");
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 700));
      }

      form.reset();
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or WhatsApp us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="section-space bg-fp-blue text-white">
      <div className="site-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <p className="eyebrow text-white/70">Get in Touch</p>
          <h2 className="section-title text-white">Tell Us What You&apos;re Looking For</h2>
          <p className="max-w-lg text-lg leading-8 text-white/72">
            We&apos;ll respond personally - usually within a few hours.
          </p>
          <div className="grid gap-4">
            {contactOptions.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="glass-panel flex items-center justify-between rounded-[24px] px-5 py-4 text-white"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/12">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                        {item.title}
                      </p>
                      <p className="mt-1 text-base">{item.value}</p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        <div className="rounded-[32px] border border-white/18 bg-white/10 p-6 shadow-soft backdrop-blur md:p-8">
          {submitted ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <p className="font-display text-4xl text-white">
                Thank you. We&apos;ll be in touch shortly.
              </p>
              <p className="mt-4 max-w-md text-base leading-7 text-white/72">
                Usually within a few hours. Connect a Formspree ID before production
                if you want live email delivery from this form.
              </p>
            </div>
          ) : (
            <form className="grid gap-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Full Name" name="name" placeholder="Your name" required />
                <Field
                  label="Email Address"
                  name="email"
                  placeholder="your@email.com"
                  type="email"
                  required
                />
              </div>
              <Field
                label="WhatsApp / Phone"
                name="phone"
                placeholder="+1 (optional)"
              />
              <div className="grid gap-4 md:grid-cols-2">
                <SelectField label="I am interested in..." name="interest" options={interestOptions} />
                <SelectField
                  label="Location preference"
                  name="location"
                  options={locationOptions}
                />
              </div>
              <SelectField label="Budget range (USD)" name="budget" options={budgetOptions} />
              <TextAreaField
                label="Tell us more"
                name="message"
                placeholder="What are you looking for? (optional)"
              />
              {error ? <p className="text-sm text-white">{error}</p> : null}
              <button
                type="submit"
                disabled={submitting}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-fp-blue hover:bg-fp-cream disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? "Sending..." : "Send My Inquiry →"}
              </button>
              <p className="text-xs leading-6 text-white/60">
                We respect your privacy. Your information is never shared or sold.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  required?: boolean;
};

function Field({ label, name, placeholder, type = "text", required }: FieldProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-white/88">
      {label}
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="rounded-[18px] border border-white/24 bg-white/8 px-4 py-3.5 text-base placeholder:text-white/46 focus:border-white/70 focus:outline-none"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-white/88">
      {label}
      <select
        name={name}
        defaultValue=""
        className="rounded-[18px] border border-white/24 bg-white/8 px-4 py-3.5 text-base focus:border-white/70 focus:outline-none"
      >
        <option value="" disabled className="text-fp-charcoal">
          Select an option
        </option>
        {options.map((option) => (
          <option key={option} value={option} className="text-fp-charcoal">
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function TextAreaField({
  label,
  name,
  placeholder,
}: {
  label: string;
  name: string;
  placeholder: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-white/88">
      {label}
      <textarea
        name={name}
        rows={5}
        placeholder={placeholder}
        className="rounded-[22px] border border-white/24 bg-white/8 px-4 py-3.5 text-base placeholder:text-white/46 focus:border-white/70 focus:outline-none"
      />
    </label>
  );
}
