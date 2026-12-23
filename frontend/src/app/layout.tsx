import type { Metadata } from "next";
import { orbitron, aldrich } from "@/config/landingpanel/fonts";
import "@fontsource-variable/outfit";
import { siteConfig } from "@/config/landingpanel/site.config";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.title} — ${siteConfig.name}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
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
