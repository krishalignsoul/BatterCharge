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

const iconStyle = "pointer-events-none absolute top-4.5 left-4 text-body";

interface FieldProps {
  label: string;
  fullWidth?: boolean;
  children: ReactNode;
}

function Field({ label, fullWidth, children }: FieldProps) {
  return (
    <label className={`min-w-0 ${fullWidth ? "sm:col-span-2" : ""}`}>
      <span className={styles.field}>
        {children}
        <span aria-hidden className={styles.highlight} />
        <span aria-hidden className={styles.bar} />
        <span className={styles.label}>{label}</span>
      </span>
    </label>
  );
}

interface ContactFormProps {
  email: string;
  partnership?: boolean;
}

export function ContactForm({ email, partnership = false }: ContactFormProps) {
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
      className="bc-panel min-w-0 scroll-mt-20 p-5 sm:p-10 xl:p-12"
    >
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {form.titleLead} <span className="text-brand-heading">{form.titleAccent}</span>
      </h2>
      <p className="mt-3 text-sm text-body">{form.note}</p>
      <form onSubmit={openDraft} className="mt-8 grid gap-6 sm:grid-cols-2">
        {form.fields.map(({ name, label, type, placeholder, icon: Icon }) => (
          <Field key={name} label={`${label} *`} fullWidth={name === "name"}>
            <Icon className={iconStyle} size={18} aria-hidden="true" />
            <input
              className={`${styles.control} pl-12`}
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
        <Field label={`${form.topicLabel} *`} fullWidth>
          <select name="topic" defaultValue="" required className={`${styles.control} pl-4`}>
            <option disabled value="">{form.topicPlaceholder}</option>
            {form.topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
          <ChevronDown className={styles.chevron} size={18} aria-hidden />
        </Field>
        <Field label={data.messageLabel} fullWidth>
          <MessageSquare className={iconStyle} size={18} aria-hidden="true" />
          <textarea className={`${styles.control} block min-h-32 pl-12`} rows={4} name="message" maxLength={1000} placeholder={form.placeholder} />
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
