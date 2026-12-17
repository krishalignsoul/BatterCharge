import { GridLines } from "@/components/common/GridLines";
import { Footer } from "@/components/LandingPanel/layout/Footer";
import { Navbar } from "@/components/LandingPanel/layout/Navbar";

export default function LandingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative flex min-h-screen flex-col has-[#nearby-map]:min-h-dvh has-[#nearby-map]:[&>footer]:hidden text-foreground">
      <GridLines />
      <Navbar />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
    </div>
  );
}
