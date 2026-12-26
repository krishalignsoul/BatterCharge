import React from "react";
import { PlusIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LogoItem {
  id: string;
  render: () => React.ReactNode;
}

export interface LogoCloudProps extends React.ComponentProps<"div"> {
  logos: readonly LogoItem[];
}

interface LogoCardProps extends React.ComponentProps<"div"> {
  logo: LogoItem;
}

/** Phones show 2 columns and 5 rows; larger screens show 6 columns and 3 rows. */
const mobileGrid = { columns: 2, rows: 5 };
const desktopGrid = { columns: 6, rows: 3 };

const lineStyles = "pointer-events-none absolute left-1/2 w-screen -translate-x-1/2 border-foreground/12";
const plusStyles = "absolute -bottom-[11.5px] -right-[11.5px] z-10 size-5 text-brand-ink";

function LogoCard({ logo, className, children, ...props }: LogoCardProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center px-3 py-7 text-body transition-colors hover:text-foreground md:px-4 md:py-9",
        className
      )}
      {...props}
    >
      <div className="animate-fade-up pointer-events-none select-none">{logo.render()}</div>
      {children}
    </div>
  );
}

/** Shared grid of partner logos with a checkerboard background and plus marks. */
export function LogoCloud({ logos, className, ...props }: LogoCloudProps) {
  const items = logos.slice(0, desktopGrid.columns * desktopGrid.rows);

  return (
    <div
      className={cn(
        "relative grid grid-cols-2 border-x border-foreground/12 md:grid-cols-6",
        className
      )}
      {...props}
    >
      <div className={cn(lineStyles, "-top-px border-t")} />

      {items.map((logo, index) => {
        const mobileRow = Math.floor(index / mobileGrid.columns);
        const mobileColumn = index % mobileGrid.columns;
        const isMobileTinted = (mobileRow + mobileColumn) % 2 === 0;
        const isHiddenOnMobile = mobileRow >= mobileGrid.rows;
        const isLastMobileRow = mobileRow >= mobileGrid.rows - 1;
        const isFirstMobileColumn = mobileColumn === 0;

        const desktopRow = Math.floor(index / desktopGrid.columns);
        const desktopColumn = index % desktopGrid.columns;
        const isDesktopTinted = (desktopRow + desktopColumn) % 2 === 0;
        const isLastDesktopRow = desktopRow === desktopGrid.rows - 1;
        const isLastDesktopColumn = desktopColumn === desktopGrid.columns - 1;

        return (
          <LogoCard
            key={logo.id}
            logo={logo}
            // The charging cable on the home page finds the grid by this name.
            data-charging-anchor={index === 0 ? "partner-first-row" : undefined}
            className={cn(
              "relative border-foreground/12",
              isHiddenOnMobile && "hidden md:flex",
              isMobileTinted ? "bg-line/45" : "bg-background",
              isFirstMobileColumn && "border-r",
              !isLastMobileRow && "border-b",
              isDesktopTinted ? "md:bg-line/45" : "md:bg-background",
              isLastDesktopColumn ? "md:border-r-0" : "md:border-r",
              isLastDesktopRow ? "md:border-b-0" : "md:border-b"
            )}
          >
            {isFirstMobileColumn && !isLastMobileRow && (
              <PlusIcon className={cn(plusStyles, "block md:hidden")} strokeWidth={1.35} />
            )}
            {!isLastDesktopRow && !isLastDesktopColumn && (
              <PlusIcon className={cn(plusStyles, "hidden md:block")} strokeWidth={1.35} />
            )}
          </LogoCard>
        );
      })}

      <div className={cn(lineStyles, "-bottom-px border-b")} />
    </div>
  );
}

export default LogoCloud;
