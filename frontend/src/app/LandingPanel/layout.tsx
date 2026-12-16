import { GridLines } from "@/components/LandingPanel/layout/GridLines";
import { Footer, Navbar } from "@/components/LandingPanel/layout";

export default function LandingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative [--guide-width:min(82.8125rem,100%_-_27rem)] min-[87.5rem]:[--guide-width:min(82.8125rem,100%_-_36rem)] flex min-h-screen flex-col has-[#nearby-map]:min-h-dvh has-[#nearby-map]:[&>footer]:hidden text-foreground">
      <GridLines />
      <Navbar />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
    </div>
  );
}
