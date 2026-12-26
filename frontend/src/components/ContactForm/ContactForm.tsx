/*
 * From Uiverse.io by dovatgabriel - https://uiverse.io/dovatgabriel/mean-stingray-9
 * MIT License, Copyright (c) dovatgabriel (Gabriel)
 */
"use client";

import React from "react";
import { ArrowRight, ChevronDown, MessageSquare } from "lucide-react";
import Button from "@/components/Button/Button";
import Card from "@/components/Card/Card";
import { siteConfig } from "@/config/landingpanel/site.config";
import { CONTACT_FORM_DATA as data } from "@/content/LandingPanel/Contact/contactForm";
import { cn } from "@/lib/utils";

export interface ContactFormProps {
  email: string;
  partnership?: boolean;
}

interface FieldProps {
  label: string;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const iconStyles = "pointer-events-none absolute top-4.5 left-4 text-body";

function Field({ label, fullWidth = false, children }: FieldProps) {
  return (
    <label className={cn("min-w-0", fullWidth && "sm:col-span-2")}>
      <span className="bc-form-field">
        {children}
        <span aria-hidden className="bc-form-highlight" />
        <span aria-hidden className="bc-form-bar" />
        <span className="bc-form-label">{label}</span>
      </span>
    </label>
  );
}

/** Contact and partnership form. Submitting opens a ready-to-send draft in the visitor's email app. */
export function ContactForm({ email, partnership = false }: ContactFormProps) {
  const form = partnership ? data.partnership : data.contact;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const subject = `${siteConfig.name}${partnership ? " partnership" : ""} — ${values.get("topic")}`;
    const body = [
      ...form.fields.map(({ name, label }) => `${label}: ${values.get(name)}`),
      "",
      values.get("message"),
    ].join("\r\n");
    window.location.assign(`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  return (
    <Card as="section" id="contact-form" size="lg" className="min-w-0 scroll-mt-20">
      <h2 className="text-h2 font-bold tracking-tight">
        {form.titleLead} <span className="text-brand-heading">{form.titleAccent}</span>
      </h2>
      <p className="mt-3 text-copy text-body">{form.note}</p>
      <form onSubmit={handleSubmit} className="mt-8 grid gap-6 sm:grid-cols-2">
        {form.fields.map(({ name, label, type, placeholder, icon: Icon }) => (
          <Field key={name} label={`${label} *`} fullWidth={name === "name"}>
            <Icon className={iconStyles} size={18} aria-hidden="true" />
            <input
              className="bc-form-control pl-12"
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
          <select name="topic" defaultValue="" required className="bc-form-control pl-4">
            <option disabled value="">{form.topicPlaceholder}</option>
            {form.topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
          <ChevronDown className="bc-form-chevron" size={18} aria-hidden />
        </Field>
        <Field label={data.messageLabel} fullWidth>
          <MessageSquare className={iconStyles} size={18} aria-hidden="true" />
          <textarea className="bc-form-control block min-h-32 pl-12" rows={4} name="message" maxLength={1000} placeholder={form.placeholder} />
        </Field>
        <div className="sm:col-span-2">
          <Button type="submit" size="lg">
            {data.submit} <ArrowRight size={17} aria-hidden="true" />
          </Button>
          <p className="mt-3 text-caption text-body">{data.instructions}</p>
        </div>
      </form>
    </Card>
  );
}

export default ContactForm;
