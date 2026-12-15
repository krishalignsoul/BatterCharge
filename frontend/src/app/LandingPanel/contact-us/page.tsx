import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/LandingPanel/Section/ContactUs/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — BatterCharge",
  description: "Get help with EV charging, bookings, payments or setting up a charging station.",
};

const email = "info@alignsoul.com";
const address = "307, Royal Trade Centre, Opp. Star Bazar, Pal-Hazira Road, Adajan Gam, Surat, Gujarat 395009, India";
const mapQuery = encodeURIComponent(`AlignSoul Connect Private Limited, ${address}`);
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
const details = [
  { icon: MapPin, label: "Address", value: address, href: mapsUrl },
  { icon: Phone, label: "Phone", value: "+91 92650 92146", href: "tel:+919265092146" },
  { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
  { icon: Clock, label: "Office hours", value: "Mon–Sat, 10:00 AM–6:30 PM IST" },
];

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:gap-24">
      <section className="lg:pt-4">
        <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
          Get in <span className="text-brand-heading">touch</span>
        </h1>
        <p className="mt-5 max-w-sm leading-relaxed text-body/85">
          Need help with a charging session or planning to install a charger? Call us, email us or visit our Surat office.
        </p>
        <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {details.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className={`group relative bc-panel py-5 pr-4 pl-20 ${href ? "transition-colors hover:border-brand" : ""}`}>
              <dt className="text-[11px] font-bold uppercase tracking-[0.15em] text-body">
                <span className={`absolute top-1/2 left-4 grid size-12 -translate-y-1/2 place-items-center rounded-xl bg-line/70 ${href ? "transition-colors group-hover:bg-brand" : ""}`}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                {label}
              </dt>
              <dd className="mt-1 text-sm font-semibold leading-relaxed">
                {href ? <a className="after:absolute after:inset-0 after:rounded-panel" href={href}>{value}</a> : value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <ContactForm email={email} />
      <section aria-labelledby="location-heading" className="col-span-full min-w-0">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5 sm:mb-10">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.15em] text-body">
              <span className="h-px w-10 bg-brand" />
              Our location
            </p>
            <h2 id="location-heading" className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              Find us in <span className="text-brand-heading">Surat</span>
            </h2>
          </div>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-foreground/20 bg-background px-6 py-3 text-sm font-semibold transition-colors hover:border-brand hover:bg-line/50"
          >
            Open in Maps
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
        <iframe
          title="AlignSoul Connect office at Royal Trade Centre, Surat"
          src={`https://maps.google.com/maps?q=${mapQuery}&z=17&output=embed`}
          className="block h-[clamp(340px,40vw,550px)] w-full rounded-panel border border-line bg-mint"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </div>
  );
}
