import { Footer, Navbar } from "@/components/LandingPanel/layout";

export default function LandingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#F7F9F5] text-[#101F2B]">
      {/* Architectural hairline grid lines in the background everywhere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex justify-center overflow-hidden"
      >
        <div className="relative h-full w-full max-w-7xl">
          <div className="absolute inset-y-0 left-[18%] hidden w-px bg-[#101F2B]/[0.07] md:block" />
          <div className="absolute inset-y-0 right-[18%] hidden w-px bg-[#101F2B]/[0.07] md:block" />
        </div>

        {/* EV 6 lime-green stepped accent lines anchored near the top-left & bottom-right corners */}
        <div className="absolute left-0 top-[88px] hidden items-start md:flex">
          <span className="h-2.5 w-2.5 bg-[#77B028]" />
          <span className="mt-2.5 h-1.5 w-24 bg-[#77B028]" />
        </div>
        <div className="absolute right-0 top-[670px] hidden items-start md:flex">
          <span className="mt-2 h-1.5 w-16 bg-[#77B028]" />
          <span className="h-2 w-2 bg-[#77B028]" />
        </div>
      </div>

      <Navbar />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
    </div>
  );
}
