"use client";

import type { FormEvent } from "react";
import { ArrowRight, MessageSquare } from "lucide-react";
import { BRAND } from "@/constants/common";
import { CONTACT_FORM_DATA as data } from "@/constants/LandingPanel";

const labelStyle = "mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-body";
const controlStyle = "w-full rounded-2xl border border-line bg-background py-4 pr-4 text-base placeholder:text-body/70 focus:outline-2 focus:outline-brand sm:text-sm";
const iconStyle = "pointer-events-none absolute top-4.5 left-4 text-body";

export function ContactForm({ email, partnership = false }: { email: string; partnership?: boolean }) {
  const form = partnership ? data.partnership : data.contact;

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const subject = `${BRAND.name}${partnership ? " partnership" : ""} — ${values.get("topic")}`;
    const body = [
      ...form.fields.map(({ name, label }) => `${label}: ${values.get(name)}`),
      "",
      values.get("message"),
    ].join("\r\n");
    window.location.assign(`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  }

  return (
    <section
      id="contact-form"
      className={`scroll-mt-20 min-w-0 ${partnership ? "" : "bc-panel p-5 sm:p-10 xl:p-12"}`}
    >
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {form.titleLead} <span className="text-brand-heading">{form.titleAccent}</span>
      </h2>
      <p className="mt-3 text-sm text-body">{form.note}</p>
      <form onSubmit={openDraft} className="mt-8 grid gap-6 sm:grid-cols-2">
        {form.fields.map(({ name, label, type, placeholder, icon: Icon }) => (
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
                maxLength={type === "email" ? 254 : 100}
                pattern={type === "tel" ? "[+]?[0-9]( ?[0-9]){6,14}" : type === "text" ? ".*\\S.*" : undefined}
                title={type === "tel" ? data.phoneHint : undefined}
                required
              />
            </span>
          </label>
        ))}
        <label className="sm:col-span-2">
          <span className={labelStyle}>{form.topicLabel} *</span>
          <select name="topic" defaultValue="" required className={`${controlStyle} pl-4`}>
            <option disabled value="">{form.topicPlaceholder}</option>
            {form.topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className={labelStyle}>{data.messageLabel}</span>
          <span className="relative block">
            <MessageSquare className={iconStyle} size={18} aria-hidden="true" />
            <textarea className={`${controlStyle} block min-h-32 pl-12`} rows={4} name="message" maxLength={1000} placeholder={form.placeholder} />
          </span>
        </label>
        <div className="sm:col-span-2">
          <button type="submit" className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-body">
            {data.submit} <ArrowRight size={17} aria-hidden="true" />
          </button>
          <p className="mt-3 text-xs text-body">{data.instructions}</p>
        </div>
      </form>
    </section>
  );
}
