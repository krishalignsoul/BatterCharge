import type { Metadata } from "next";
import { Aldrich, Orbitron } from "next/font/google";
import "@fontsource-variable/outfit";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const aldrich = Aldrich({
  variable: "--font-aldrich",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BatterCharge — One App for Every EV Charger",
  description:
    "All your EV charging, simplified and connected. Discover, charge, and pay across EV charging networks with BatterCharge.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${orbitron.variable} ${aldrich.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
