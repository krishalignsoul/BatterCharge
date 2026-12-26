import React from "react";
import Image from "next/image";
import {
  Battery,
  ChevronRight,
  LocateFixed,
  MapPin,
  Navigation,
  Plus,
  Search,
  SlidersVertical,
  Zap,
} from "lucide-react";
import Phone from "@/components/Phone/Phone";
import { appPreviewContent } from "@/content/LandingPanel/Home/appPreview";
import { cn } from "@/lib/utils";

export interface AppPreviewProps {
  /** 0 shows the home screen, 1 the booking screen, and any other step the live charging screen. */
  stepIndex: number;
}

const { home, booking, live } = appPreviewContent;

function StreetMap() {
  return (
    <svg viewBox="0 0 390 190" fill="none" aria-hidden="true" className="absolute inset-x-0 top-0 bg-mist">
      <path fill="var(--color-mint)" d="M0 0H54L42 48L24 62L18 96L26 124L12 190H0Z" />
      <g stroke="var(--color-surface)" strokeWidth="3">
        <path d="M60 30L390 78M40 76L390 128M30 122L390 176M190 0L160 190M280 0L300 190M350 0L380 190" />
      </g>
      <g stroke="var(--color-line)" strokeWidth="8">
        <path d="M82 0L44 190M156 30L122 190M138 116Q172 114 180 142L190 190M230 30L262 190M312 0L346 190M82 6L140 24M250 26L312 6" />
      </g>
      <g fill="var(--color-body)" className="text-caption font-medium">
        <text transform="translate(51 158) rotate(-79)">{home.streets[0]}</text>
        <text transform="translate(172 134) rotate(77)">{home.streets[1]}</text>
      </g>
    </svg>
  );
}

function WalletCard() {
  return (
    <div className="relative h-[134px] w-[176px]">
      <svg viewBox="0 0 176 134" aria-hidden="true" className="absolute inset-0 stroke-line">
        <rect x="11" y="2" width="154" height="40" rx="12" className="fill-mint" />
        <rect x="4" y="15" width="168" height="40" rx="12" className="fill-background" />
        <path
          className="fill-surface"
          d="M13 32H48C66 32 62 58 87 58S108 32 126 32H163Q175 32 175 44V121Q175 133 163 133H13Q1 133 1 121V44Q1 32 13 32Z"
        />
      </svg>
      <Plus className="absolute right-3.5 top-[43px] size-7 rounded-full bg-brand p-1.5" strokeWidth={3} />
      <div className="absolute bottom-2.5 left-3">
        <p className="text-caption font-semibold text-brand-ink">{home.walletLabel}</p>
        <p className="text-2xl font-semibold">{home.walletBalance}</p>
      </div>
    </div>
  );
}

function HomeScreen() {
  return (
    <>
      <StreetMap />
      <LocateFixed className="absolute right-2 top-[121px] size-9 rounded-full bg-brand p-2" />

      <div className="absolute inset-x-0 bottom-0 top-[164px] overflow-hidden rounded-t-[28px] bg-background px-2.5 pt-2.5">
        <div className="mx-auto h-1 w-16 rounded-full bg-muted" />

        <div className="mt-2.5 flex items-center gap-3">
          <div className="flex h-10 flex-1 items-center gap-2.5 rounded-full border border-line bg-surface px-3 text-body">
            <Search size={18} strokeWidth={2.5} className="text-foreground" />
            {home.search}
          </div>
          <SlidersVertical className="size-[42px] rounded-full bg-foreground p-3 text-surface" />
        </div>

        <div className="mt-2 flex justify-between text-[15px]">
          {home.filters.map((filter, index) => (
            <span
              key={filter}
              className={cn(
                "flex h-[31px] items-center gap-1.5 whitespace-nowrap rounded-full border px-4",
                filter === home.activeFilter ? "border-foreground bg-foreground font-medium text-surface" : "border-line bg-surface text-body"
              )}
            >
              {filter}
              {index === 0 && <Zap size={16} fill="currentColor" className="text-foreground" />}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-end gap-1.5">
          <div className="relative h-[144px] flex-1 rounded-2xl bg-linear-to-br from-mint to-background">
            <p className="absolute right-1.5 top-3 font-semibold">{home.car}</p>
            <Image src={home.carImage} alt="" width={480} height={267} sizes="100px" className="absolute left-0 top-[46px] w-[162px] max-w-none" />
            <ChevronRight size={20} strokeWidth={2.5} className="absolute bottom-1.5 right-1" />
          </div>
          <WalletCard />
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-h6 font-bold">{home.nearby}</span>
          <span className="text-copy text-body">{home.seeAll}</span>
        </div>

        {home.stations.map((station, index) => (
          <div
            key={station.name}
            className={cn("relative mt-2.5 rounded-2xl border-2 bg-surface px-3.5 pb-2.5 pt-3", index === 0 ? "border-brand" : "border-line")}
          >
            <div className="flex items-center gap-2 font-semibold">
              <span className="rounded-md bg-orange-100 px-1.5 text-[10px] text-red-600">{station.type}</span>
              {station.network}
            </div>
            <p className="mt-1 max-w-[230px] text-h5 font-bold leading-[1.25]">{station.name}</p>
            <p className="mt-1 max-w-[200px] text-caption text-body">{station.address}</p>
            <div className="mt-2 flex items-center gap-2.5 text-copy font-medium">
              <span className="flex items-center gap-1.5 rounded-full border border-brand px-2 py-0.5">
                <MapPin size={15} className="text-brand-heading" />
                {station.distance}
              </span>
              <span className="flex items-center gap-1.5">
                <Battery size={18} />
                {station.power}
              </span>
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-full bg-brand" />
                {station.status}
              </span>
            </div>
            <Navigation size={22} fill="currentColor" className="absolute bottom-4 right-4 text-brand-ink" />
          </div>
        ))}
      </div>
    </>
  );
}

function BookingScreen() {
  return (
    <div className="absolute inset-0 px-5 pt-[84px]">
      <div className="rounded-3xl border-2 border-brand/60 bg-surface p-5">
        <div className="flex items-center justify-between">
          <span className="rounded-md bg-orange-100 px-2 py-0.5 text-caption font-bold text-red-600">
            {booking.station}
          </span>
          <span className="text-h6 font-bold text-brand-ink">{booking.power}</span>
        </div>
        <p className="mt-3 text-h5 font-bold">{booking.stationName}</p>
        <p className="mt-1 text-md text-body">{booking.connector}</p>
      </div>

      <p className="mt-8 text-md font-bold uppercase tracking-wider text-body">{booking.selectDuration}</p>
      <div className="mt-3 grid grid-cols-3 gap-3 text-center text-h6 font-semibold">
        {booking.durations.map((duration) => (
          <span
            key={duration}
            className={cn(
              "rounded-2xl border py-4",
              duration === booking.activeDuration ? "border-foreground bg-foreground text-background" : "border-line bg-surface text-body"
            )}
          >
            {duration}
          </span>
        ))}
      </div>

      <div className="absolute inset-x-5 bottom-[118px]">
        <div className="flex items-center justify-between rounded-2xl border border-line bg-line/45 p-5 text-h5">
          <span className="text-body">{booking.wallet}</span>
          <span className="font-bold">{booking.total}</span>
        </div>
        <div className="mt-5 rounded-2xl bg-brand py-5 text-center text-h5 font-bold">{booking.confirm}</div>
      </div>
    </div>
  );
}

function LiveScreen() {
  return (
    <div className="absolute inset-0 px-5 pt-[84px]">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2.5 rounded-full bg-line px-4 py-2 text-md font-semibold">
          <span className="size-3 rounded-full bg-brand motion-safe:animate-pulse" />
          {live.status}
        </span>
        <span className="text-h5 font-bold text-brand-ink">{live.chargingPower}</span>
      </div>

      <div className="mt-8 rounded-3xl border-2 border-brand/60 bg-surface p-6">
        <p className="text-h5 font-bold">{live.stationName}</p>
        <p className="mt-1 text-md text-body">{live.rate}</p>

        <div className="mt-12 flex justify-between text-h6 font-semibold">
          <span>{live.battery}</span>
          <span className="text-brand-ink">{live.level}</span>
        </div>
        <div className="mt-3 h-4 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-brand" style={{ width: live.level }} />
        </div>
        <p className="mt-3 text-md text-body">{live.timeLeft}</p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 text-center">
        {live.totals.map(({ label, value }) => (
          <div key={label} className="rounded-2xl border border-line bg-surface px-3 py-7">
            <p className="text-copy uppercase text-body">{label}</p>
            <p className="mt-1 text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Phone mockup showing one step of the BatterCharge app. */
export function AppPreview({ stepIndex }: AppPreviewProps) {
  const [screen, Screen] =
    stepIndex === 0 ? [home, HomeScreen] : stepIndex === 1 ? [booking, BookingScreen] : [live, LiveScreen];

  return (
    <Phone
      clock={appPreviewContent.clock}
      tabs={appPreviewContent.tabs}
      activeTab={screen.activeTab}
      label={screen.label}
    >
      <Screen />
    </Phone>
  );
}

export default AppPreview;
