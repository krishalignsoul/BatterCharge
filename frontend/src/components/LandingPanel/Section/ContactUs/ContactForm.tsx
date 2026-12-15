"use client";

import type { FormEvent } from "react";
import { ArrowRight, Mail, MessageSquare, Phone, User } from "lucide-react";

const fields = [
  { name: "name", label: "Full name", type: "text", placeholder: "Your full name", icon: User },
  { name: "email", label: "Email address", type: "email", placeholder: "you@example.com", icon: Mail },
  { name: "tel", label: "Phone number", type: "tel", placeholder: "+91 00000 00000", icon: Phone },
];
const topics = [
  "Charging session",
  "Booking a charger",
  "Payments and refunds",
  "Charger installation",
  "Fleet and business enquiries",
  "Other",
];

const labelStyle = "mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-body";
const controlStyle = "w-full rounded-2xl border border-line bg-background py-4 pr-4 text-base placeholder:text-body/70 focus:outline-2 focus:outline-brand sm:text-sm";
const iconStyle = "pointer-events-none absolute top-4.5 left-4 text-body";

export function ContactForm({ email }: { email: string }) {
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `BatterCharge — ${data.get("topic")}`;
    const body = [
      ...fields.map(({ name, label }) => `${label}: ${data.get(name)}`),
      "",
      data.get("message"),
    ].join("\r\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="min-w-0 bc-panel p-5 sm:p-10 xl:p-12">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Send a <span className="text-brand-heading">message</span>
      </h2>
      <p className="mt-3 text-sm text-body">For urgent charging issues, please call us directly.</p>
      <form onSubmit={openDraft} className="mt-8 grid gap-6 sm:grid-cols-2">
        {fields.map(({ name, label, type, placeholder, icon: Icon }) => (
          <label key={name} className={name === "name" ? "sm:col-span-2" : "min-w-0"}>
            <span className={labelStyle}>{label} *</span>
            <span className="relative block">
              <Icon className={iconStyle} size={18} aria-hidden="true" />
              <input
                className={`${controlStyle} pl-12`}
                name={name}
                autoComplete={name}
                type={type}
                placeholder={placeholder}
                pattern={type === "tel" ? "[+]?[0-9]( ?[0-9]){6,14}" : undefined}
                title={type === "tel" ? "Use digits, spaces and an optional leading +" : undefined}
                required
              />
            </span>
          </label>
        ))}
        <label className="sm:col-span-2">
          <span className={labelStyle}>Interested in *</span>
          <select name="topic" defaultValue="" required className={`${controlStyle} pl-4`}>
            <option disabled value="">Select a topic</option>
            {topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className={labelStyle}>Your message</span>
          <span className="relative block">
            <MessageSquare className={iconStyle} size={18} aria-hidden="true" />
            <textarea className={`${controlStyle} block min-h-32 pl-12`} rows={4} name="message" placeholder="How can we help?" />
          </span>
        </label>
        <div className="sm:col-span-2">
          <button type="submit" className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-body">
            Continue to email <ArrowRight size={17} aria-hidden="true" />
          </button>
          <p className="mt-3 text-xs text-body">Review and send your message in your email app.</p>
        </div>
      </form>
    </section>
  );
}
