import React from "react";
import { BatteryFull, Signal, Wifi, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PhoneTab {
  label: string;
  icon: LucideIcon;
}

export interface PhoneProps {
  clock: string;
  tabs: readonly PhoneTab[];
  /** Label of the highlighted tab. Leave it out to hide the tab bar. */
  activeTab?: string;
  /** Describes the screen to screen readers. Leave it out when the phone is already hidden from them. */
  label?: string;
  className?: string;
  /** The app screen, drawn on a 390 × 844 area. */
  children: React.ReactNode;
}

function StatusBar({ clock }: Pick<PhoneProps, "clock">) {
  return (
    <div className="absolute inset-x-0 top-[11px] flex h-[34px] items-center gap-1.5 pl-12 pr-8 font-semibold">
      <span className="mr-auto">{clock}</span>
      <span className="absolute left-1/2 h-full w-[122px] -translate-x-1/2 rounded-full bg-foreground" />
      <Signal size={18} />
      <Wifi size={18} />
      <BatteryFull size={22} />
    </div>
  );
}

function TabBar({ tabs, activeTab }: Pick<PhoneProps, "tabs" | "activeTab">) {
  return (
    <div
      className={cn(
        "absolute inset-x-3 bottom-5 flex h-[66px] items-center justify-between rounded-full bg-foreground p-2.5 text-line/70 motion-safe:transition-opacity motion-safe:duration-300",
        !activeTab && "opacity-0"
      )}
    >
      {tabs.map(({ label, icon: Icon }) => (
        <span
          key={label}
          className={cn(
            "flex h-full items-center justify-center gap-2 rounded-full",
            label === activeTab ? "bg-brand px-5 font-semibold text-foreground" : "w-16"
          )}
        >
          <Icon size={22} />
          {label === activeTab && label}
        </span>
      ))}
    </div>
  );
}

/** Shared phone mockup with the frame, status bar, and tab bar. The app screen goes inside. */
export function Phone({ clock, tabs, activeTab, label, className, children }: PhoneProps) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      className={cn(
        "relative h-[470px] w-[222px] shrink-0 overflow-hidden rounded-[38px] border-[5px] border-foreground bg-background text-foreground shadow-[-10px_24px_50px_color-mix(in_srgb,_var(--color-foreground)_22%,_transparent)] ring-2 ring-line",
        className
      )}
    >
      {/* Every screen is drawn at 390 × 844 and scaled down together. */}
      <div className="relative h-[844px] w-[390px] origin-top-left scale-[0.545] text-left text-md">
        {children}
        <StatusBar clock={clock} />
        <TabBar tabs={tabs} activeTab={activeTab} />
        <div className="absolute inset-x-0 bottom-2 mx-auto h-[5px] w-[136px] rounded-full bg-foreground" />
      </div>
    </div>
  );
}

export default Phone;
