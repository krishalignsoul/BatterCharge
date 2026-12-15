import { Footer, Navbar } from "@/components/LandingPanel/layout";

export default function LandingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative flex min-h-screen flex-col has-[#nearby-map]:min-h-dvh has-[#nearby-map]:[&>footer]:hidden bg-background text-foreground">
      {/* Architectural hairline grid lines in the background everywhere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex justify-center overflow-hidden"
      >
        <div className="relative h-full w-full max-w-7xl">
          <div className="absolute inset-y-0 left-[18%] hidden w-px bg-foreground/[0.07] md:block" />
          <div className="absolute inset-y-0 right-[18%] hidden w-px bg-foreground/[0.07] md:block" />
        </div>
      </div>

      <Navbar />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
    </div>
  );
}
