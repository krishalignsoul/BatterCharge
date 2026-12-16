import type { Metadata } from "next";
import { AboutUs } from "@/components/LandingPanel/Section/AboutUs";

export const metadata: Metadata = {
  title: "About Us — BatterCharge",
  description: "Learn how BatterCharge helps EV drivers find, reserve and pay for charging across India.",
};

export default function AboutUsPage() {
  return <AboutUs />;
}
