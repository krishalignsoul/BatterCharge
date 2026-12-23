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
        "relative grid grid-cols-2 border-x border-foreground/12 md:grid-cols-6",
        className,
      )}
      {...props}
    >
      <div className="pointer-events-none absolute -top-px left-1/2 w-screen -translate-x-1/2 border-t border-foreground/12" />

      {items.map((logo, idx) => {
        const mobileRow = Math.floor(idx / 2);
        const mobileCol = idx % 2;
        const isMobileAlt = (mobileRow + mobileCol) % 2 === 0;
        const isHiddenMobile = idx >= 10;
        const isLastMobileRow = mobileRow >= 4;
        const showMobilePlus = mobileCol === 0 && !isLastMobileRow;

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
              "relative border-foreground/12",
              isHiddenMobile ? "hidden md:flex" : "",
              isMobileAlt ? "bg-line/45" : "bg-background",
              mobileCol === 0 ? "border-r" : "",
              !isLastMobileRow ? "border-b" : "",
              isMdAlt ? "md:bg-line/45" : "md:bg-background",
              !isLastMdCol ? "md:border-r" : "md:border-r-0",
              !isLastMdRow ? "md:border-b" : "md:border-b-0",
            )}
            logo={logo}
          >
            {showMobilePlus ? (
              <PlusIcon
                className="absolute -bottom-[11.5px] -right-[11.5px] z-10 block size-5 text-brand-ink md:hidden"
                strokeWidth={1.35}
              />
            ) : null}
            {showMdPlus ? (
              <PlusIcon
                className="absolute -bottom-[11.5px] -right-[11.5px] z-10 hidden size-5 text-brand-ink md:block"
                strokeWidth={1.35}
              />
            ) : null}
          </LogoCard>
        );
      })}

      <div className="pointer-events-none absolute -bottom-px left-1/2 w-screen -translate-x-1/2 border-b border-foreground/12" />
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
        "flex items-center justify-center px-3 py-7 text-body transition-colors hover:text-foreground md:px-4 md:py-9",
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
