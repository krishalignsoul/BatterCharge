import { GridLines } from "@/app/LandingPanel/layout/GridLines";
import Footer from "@/app/LandingPanel/layout/Footer";
import Header from "@/app/LandingPanel/layout/Header";

export default function LandingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative flex min-h-screen flex-col has-[#nearby-map]:min-h-dvh has-[#nearby-map]:[&>footer]:hidden text-foreground">
      <GridLines />
      <Header />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
    </div>
  );
}
