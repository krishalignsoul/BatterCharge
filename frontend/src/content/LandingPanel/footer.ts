import type { FooterColumn } from "@/lib/landing.types";
import { LANDING_ROUTES } from "@/constants/routes";

export const FOOTER_DATA = {
  ctaHeading: "Ready to replace 6 charging apps with one?",
  ctaSubtext: "Join the BatterCharge early access list for drivers and fleets.",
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
        { label: "Help Center", href: LANDING_ROUTES.faq },
        { label: "Contact Us", href: LANDING_ROUTES.contact },
        { label: "Privacy Policy", href: LANDING_ROUTES.cta },
        { label: "Terms of Service", href: LANDING_ROUTES.cta },
      ],
    },
  ] satisfies FooterColumn[],
} as const;

export const footerContent = {
  socials: [
    { label: "in", name: "LinkedIn", href: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() },
    { label: "X", name: "X", href: process.env.NEXT_PUBLIC_X_URL?.trim() },
    { label: "IG", name: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() },
  ],
  privacy: "Privacy Policy",
  terms: "Terms & Conditions",
} as const;
