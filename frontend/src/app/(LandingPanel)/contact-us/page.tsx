import type { Metadata } from "next";
import { ContactUs } from "@/components/LandingPanel/Section/ContactUs";

export const metadata: Metadata = {
  title: "Contact Us — BatterCharge",
  description: "Get help with EV charging, bookings, payments or setting up a charging station.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string | string[] }>;
}) {
  const partnership = (await searchParams).topic === "partnership";
  return <ContactUs partnership={partnership} />;
}
