import type { FooterColumn } from "@/lib/landing.types";
import { siteConfig } from "@/config/landingpanel/site.config";
import { LANDING_ROUTES } from "@/constants/routes";

export const FOOTER_DATA = {
  ctaHeading: "Use one charging app instead of 6.",
  ctaSubtext: "Join our early access list. It is open to drivers and to businesses with many EVs.",
  inputPlaceholder: "Enter your email",
  ctaButton: "Get Early Access",
  columns: [
    {
      title: "PRODUCT",
      links: [
        { label: "How It Works", href: LANDING_ROUTES.howItWorks },
        { label: "Features", href: LANDING_ROUTES.features },
        { label: "Reviews", href: LANDING_ROUTES.reviews },
      ],
    },
    {
      title: "COMPANY",
      links: [
        { label: "About", href: LANDING_ROUTES.about },
        { label: "Blog", href: LANDING_ROUTES.blog },
        { label: "BatterCharge Pass", href: LANDING_ROUTES.pass },
        { label: "Download App", href: LANDING_ROUTES.download },
      ],
    },
    {
      title: "SUPPORT",
      links: [
        { label: "Help", href: LANDING_ROUTES.faq },
        { label: "Contact Us", href: LANDING_ROUTES.contact },
        { label: "Privacy Policy", href: LANDING_ROUTES.cta },
        { label: "Terms of Service", href: LANDING_ROUTES.cta },
      ],
    },
  ] satisfies FooterColumn[],
} as const;

export const footerContent = {
  socials: [
    { label: "in", name: "LinkedIn", href: siteConfig.socials.linkedin },
    { label: "X", name: "X", href: siteConfig.socials.x },
    { label: "IG", name: "Instagram", href: siteConfig.socials.instagram },
  ],
  privacy: "Privacy Policy",
  terms: "Terms of Service",
} as const;
