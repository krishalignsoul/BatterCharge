import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata } from "@/content/LandingPanel/FindNearby/metadata";

export const metadata: Metadata = pageMetadata;

export default function FindNearbyLayout({ children }: { children: ReactNode }) {
  return children;
}
