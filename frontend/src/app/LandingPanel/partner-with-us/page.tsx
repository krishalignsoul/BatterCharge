import type { Metadata } from "next";
import { PartnerWithUs } from "@/components/LandingPanel/Section/PartnerWithUs";

export const metadata: Metadata = {
  title: "Partner with us — BatterCharge",
  description: "Contact BatterCharge about hosting chargers, connecting a charging network or charging your fleet.",
};

export default function PartnerWithUsPage() {
  return <PartnerWithUs />;
}
