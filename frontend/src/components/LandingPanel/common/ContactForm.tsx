/*
 * From Uiverse.io by dovatgabriel - https://uiverse.io/dovatgabriel/mean-stingray-9
 * MIT License, Copyright (c) dovatgabriel (Gabriel)
 */
"use client";

import type { FormEvent, ReactNode } from "react";
import { ArrowRight, ChevronDown, MessageSquare } from "lucide-react";
import { BRAND } from "@/constants/common";
import { CONTACT_FORM_DATA as data } from "@/constants/LandingPanel";
import styles from "@/styles/LandingPanel/Section/ContactUs/ContactForm.module.css";

const labelStyle = "mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-body";
const controlStyle = "w-full rounded-2xl border border-line bg-background py-4 pr-4 text-base placeholder:text-body/70 focus:outline-2 focus:outline-brand sm:text-sm";
const iconStyle = "pointer-events-none absolute top-4.5 left-4 text-body";

interface FieldProps {
  label: string;
  floating: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

function Field({ label, floating, fullWidth, children }: FieldProps) {
  return (
    <label className={`min-w-0 ${fullWidth ? "sm:col-span-2" : ""}`}>
      {floating ? (
        <span className={styles.field}>
          {children}
          <span aria-hidden className={styles.highlight} />
          <span aria-hidden className={styles.bar} />
          <span className={styles.label}>{label}</span>
        </span>
      ) : (
        <>
          <span className={labelStyle}>{label}</span>
          <span className="relative block">{children}</span>
        </>
      )}
    </label>
  );
}

interface ContactFormProps {
  email: string;
  partnership?: boolean;
  floatingLabels?: boolean;
}

export function ContactForm({ email, partnership = false, floatingLabels = false }: ContactFormProps) {
  const form = partnership ? data.partnership : data.contact;

  const control = floatingLabels ? styles.control : controlStyle;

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
          <Field key={name} label={`${label} *`} floating={floatingLabels} fullWidth={name === "name"}>
            <Icon className={iconStyle} size={18} aria-hidden="true" />
            <input
              className={`${control} pl-12`}
              name={name}
              autoComplete={name}
              type={type}
              placeholder={placeholder}
              maxLength={type === "email" ? 254 : 100}
              pattern={type === "tel" ? "[+]?[0-9]( ?[0-9]){6,14}" : type === "text" ? ".*\\S.*" : undefined}
              title={type === "tel" ? data.phoneHint : undefined}
              required
            />
          </Field>
        ))}
        <Field label={`${form.topicLabel} *`} floating={floatingLabels} fullWidth>
          <select name="topic" defaultValue="" required className={`${control} pl-4`}>
            <option disabled value="">{form.topicPlaceholder}</option>
            {form.topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
          {floatingLabels && <ChevronDown className={styles.chevron} size={18} aria-hidden />}
        </Field>
        <Field label={data.messageLabel} floating={floatingLabels} fullWidth>
          <MessageSquare className={iconStyle} size={18} aria-hidden="true" />
          <textarea className={`${control} block min-h-32 pl-12`} rows={4} name="message" maxLength={1000} placeholder={form.placeholder} />
        </Field>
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
