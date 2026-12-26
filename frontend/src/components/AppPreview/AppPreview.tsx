import React from "react";
import Image from "next/image";
import { appPreviewContent } from "@/content/LandingPanel/Home/appPreview";
import { cn } from "@/lib/utils";

export interface AppPreviewProps {
  /** 0 shows the app screenshot, 1 the booking screen, and any other step the live charging screen. */
  stepIndex: number;
}

interface PhoneFrameProps {
  tab: string;
  children: React.ReactNode;
}

const phoneStyles =
  "bc-phone-frame relative h-[470px] rounded-[42px] border-[5px] border-foreground bg-background text-foreground shadow-[-10px_24px_50px_color-mix(in_srgb,_var(--color-foreground)_22%,_transparent)] ring-2 ring-line";

function PhoneFrame({ tab, children }: PhoneFrameProps) {
  const { book, map, stats, user, home, liveTab } = appPreviewContent;
  const tabs = tab === book ? [book, map, stats, user] : [home, map, liveTab, user];

  return (
    <div className={cn(phoneStyles, "flex w-[245px] flex-col justify-between p-3.5")}>
      <div>
        <div className="flex items-center justify-between px-2 pt-0.5 text-[10px] font-semibold text-foreground">
          <span>{appPreviewContent.clock}</span>
          <span className="h-4 w-16 rounded-full bg-foreground" />
          <span className="text-[9px]">{appPreviewContent.network}</span>
        </div>

        {children}
      </div>
      <div className="flex items-center justify-between rounded-full bg-foreground px-3 py-2 text-[10px] text-line/70">
        {tabs.map((label) => (
          <span key={label} className={cn(label === tab && "rounded-full bg-brand px-3 py-1 font-bold text-foreground")}>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function BookingScreen() {
  return (
    <>
      <div className="mt-4 rounded-2xl border border-brand/60 bg-surface p-3">
        <div className="flex items-center justify-between">
          <span className="rounded bg-line px-1.5 py-0.5 text-[8px] font-bold uppercase text-foreground">
            {appPreviewContent.station}
          </span>
          <span className="text-[10px] font-bold text-brand-ink">
            {appPreviewContent.power}
          </span>
        </div>
        <p className="mt-1.5 text-caption font-bold text-foreground">
          {appPreviewContent.stationName}
        </p>
        <p className="text-[10px] text-body/75">
          {appPreviewContent.connector}
        </p>
      </div>

      <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-body/70">
        {appPreviewContent.selectDuration}
      </p>
      <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-small font-semibold">
        <span className="rounded-xl border border-foreground/15 bg-surface py-2 text-body">
          {appPreviewContent.halfHour}
        </span>
        <span className="rounded-xl bg-foreground py-2 text-background">
          {appPreviewContent.hour}
        </span>
        <span className="rounded-xl border border-foreground/15 bg-surface py-2 text-body">
          {appPreviewContent.twoHours}
        </span>
      </div>

      <div className="mt-3.5 flex items-center justify-between rounded-xl border border-foreground/10 bg-line/45 px-3 py-2.5 text-caption">
        <span className="text-body">{appPreviewContent.wallet}</span>
        <span className="font-bold text-foreground">{appPreviewContent.total}</span>
      </div>

      <div className="mt-3 rounded-xl bg-brand py-2.5 text-center text-caption font-bold text-foreground">
        {appPreviewContent.confirm}
      </div>
    </>
  );
}

function LiveScreen() {
  return (
    <>
      <div className="mt-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-line px-2.5 py-1 text-[10px] font-semibold text-foreground">
          <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
          {appPreviewContent.live}
        </span>
        <span className="text-caption font-bold text-brand-ink">{appPreviewContent.chargingPower}</span>
      </div>

      <div className="mt-3 rounded-2xl border border-brand/60 bg-surface p-3.5">
        <p className="text-caption font-bold text-foreground">
          {appPreviewContent.stationName}
        </p>
        <p className="mt-0.5 text-[10px] text-body/75">
          {appPreviewContent.rate}
        </p>

        <div className="mt-4">
          <div className="flex justify-between text-small font-semibold text-foreground">
            <span>{appPreviewContent.battery}</span>
            <span className="text-brand-ink">{appPreviewContent.level}</span>
          </div>
          <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-line">
            <div className="h-full rounded-full bg-brand" style={{ width: appPreviewContent.level }} />
          </div>
          <p className="mt-1.5 text-[10px] text-body/70">
            {appPreviewContent.timeLeft}
          </p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-center">
        <div className="rounded-xl border border-foreground/10 bg-surface p-2.5">
          <p className="text-[9px] uppercase text-body/70">{appPreviewContent.delivered}</p>
          <p className="mt-0.5 text-copy font-bold text-foreground">{appPreviewContent.energy}</p>
        </div>
        <div className="rounded-xl border border-foreground/10 bg-surface p-2.5">
          <p className="text-[9px] uppercase text-body/70">{appPreviewContent.amount}</p>
          <p className="mt-0.5 text-copy font-bold text-foreground">{appPreviewContent.cost}</p>
        </div>
      </div>
    </>
  );
}

/** Phone mockup showing one step of the BatterCharge app. */
export function AppPreview({ stepIndex }: AppPreviewProps) {
  if (stepIndex === 0) {
    return (
      <div className={cn(phoneStyles, "w-[218px] overflow-hidden")}>
        {/* Map the angled screen corners (104,13), (452,118), (467,967), (100,919) to the 208 × 460 display. */}
        <Image
          src={appPreviewContent.imageSrc}
          alt={appPreviewContent.imageAlt}
          width={528}
          height={1024}
          priority
          className="absolute left-0 top-0 max-w-none origin-top-left"
          style={{
            transform: "matrix3d(0.546391387, -0.1585399853, 0, -0.0002033105, 0.002412324, 0.5254468086, 0, 0.0000616011, 0, 0, 1, 0, -56.8560644572, 9.6573499642, 0, 1)",
          }}
        />
      </div>
    );
  }

  return stepIndex === 1 ? (
    <PhoneFrame tab={appPreviewContent.book}><BookingScreen /></PhoneFrame>
  ) : (
    <PhoneFrame tab={appPreviewContent.liveTab}><LiveScreen /></PhoneFrame>
  );
}

export default AppPreview;
