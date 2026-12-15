import { PlusIcon } from "lucide-react";
import type React from "react";
import { cn } from "@/lib/utils";

export type LogoItem = {
  id: string;
  render: () => React.ReactNode;
};

type LogoCloudProps = React.ComponentProps<"div"> & {
  logos: LogoItem[];
};

export function LogoCloud({ logos, className, ...props }: LogoCloudProps) {
  const items = logos.slice(0, 18);

  return (
    <div
      className={cn(
        "relative grid grid-cols-2 border-x border-[#101F2B]/12 sm:grid-cols-3 md:grid-cols-6",
        className,
      )}
      {...props}
    >
      <div className="pointer-events-none absolute -top-px left-1/2 w-screen -translate-x-1/2 border-t border-[#101F2B]/12" />

      {items.map((logo, idx) => {
        const mdRow = Math.floor(idx / 6);
        const mdCol = idx % 6;
        const isMdAlt = (mdRow + mdCol) % 2 === 0;
        const isLastMdRow = mdRow === 2;
        const isLastMdCol = mdCol === 5;
        const showMdPlus = !isLastMdRow && !isLastMdCol;

        return (
          <LogoCard
            key={logo.id}
            data-charging-anchor={idx === 0 ? "partner-first-row" : undefined}
            className={cn(
              "relative border-[#101F2B]/12",
              idx % 2 === 0 ? "border-r bg-[#DCE7E3]/45" : "bg-[#F7F9F5]",
              idx < 16 ? "border-b" : "",
              isMdAlt ? "md:bg-[#DCE7E3]/45" : "md:bg-[#F7F9F5]",
              !isLastMdCol ? "md:border-r" : "md:border-r-0",
              !isLastMdRow ? "md:border-b" : "md:border-b-0",
            )}
            logo={logo}
          >
            {showMdPlus ? (
              <PlusIcon
                className="absolute -bottom-[11.5px] -right-[11.5px] z-10 hidden size-5 text-[#77B028] md:block"
                strokeWidth={1.35}
              />
            ) : null}
          </LogoCard>
        );
      })}

      <div className="pointer-events-none absolute -bottom-px left-1/2 w-screen -translate-x-1/2 border-b border-[#101F2B]/12" />
    </div>
  );
}

type LogoCardProps = React.ComponentProps<"div"> & {
  logo: LogoItem;
};

function LogoCard({ logo, className, children, ...props }: LogoCardProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center px-3 py-7 text-[#263D47] transition-colors hover:text-[#101F2B] md:px-4 md:py-9",
        className,
      )}
      {...props}
    >
      <div
        key={logo.id}
        className="animate-fade-up pointer-events-none select-none"
      >
        {logo.render()}
      </div>
      {children}
    </div>
  );
}
