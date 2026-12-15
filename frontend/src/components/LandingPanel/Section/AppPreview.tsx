import Image from "next/image";

export function AppPreview({ stepIndex }: { stepIndex: number }) {
  if (stepIndex === 0) {
    return (
      <div className="relative h-[460px] w-[260px] sm:h-[500px] sm:w-[280px]">
        <Image
          src="/images/how-it-works-phone-1.png"
          alt="BatterCharge mobile app showing nearby EV chargers"
          fill
          sizes="(max-width: 640px) 260px, 280px"
          priority
          className="object-contain drop-shadow-[0_24px_45px_rgba(16,31,43,0.18)]"
        />
      </div>
    );
  }

  if (stepIndex === 1) {
    return (
      <div className="relative flex h-[470px] w-[245px] flex-col justify-between rounded-[42px] border-[5px] border-foreground bg-background p-3.5 text-foreground shadow-[-10px_24px_50px_rgba(16,31,43,0.22)] ring-2 ring-line [transform:perspective(1100px)_rotateY(-12deg)_rotateX(2deg)]">
        <div>
          <div className="flex items-center justify-between px-2 pt-0.5 text-[10px] font-semibold text-foreground">
            <span>9:41</span>
            <span className="h-4 w-16 rounded-full bg-foreground" />
            <span className="text-[9px]">5G</span>
          </div>

          <div className="mt-4 rounded-2xl border border-brand/60 bg-surface p-3">
            <div className="flex items-center justify-between">
              <span className="rounded bg-line px-1.5 py-0.5 text-[8px] font-bold uppercase text-foreground">
                STATION
              </span>
              <span className="text-[10px] font-bold text-brand-ink">
                60 kW DC
              </span>
            </div>
            <p className="mt-1.5 text-xs font-bold text-foreground">
              Mantri Mall Charging Station
            </p>
            <p className="text-[10px] text-body/75">
              Gun 2 · CCS2 · Available
            </p>
          </div>

          <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-body/70">
            Select Duration
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-[11px] font-semibold">
            <span className="rounded-xl border border-foreground/15 bg-surface py-2 text-body">
              30m
            </span>
            <span className="rounded-xl bg-foreground py-2 text-background">
              1 hr
            </span>
            <span className="rounded-xl border border-foreground/15 bg-surface py-2 text-body">
              2 hr
            </span>
          </div>

          <div className="mt-3.5 flex items-center justify-between rounded-xl border border-foreground/10 bg-line/45 px-3 py-2.5 text-xs">
            <span className="text-body">Wallet · ₹350</span>
            <span className="font-bold text-foreground">₹312</span>
          </div>

          <div className="mt-3 rounded-xl bg-brand py-2.5 text-center text-xs font-bold text-foreground">
            Confirm Booking
          </div>
        </div>

        <div className="flex items-center justify-between rounded-full bg-foreground px-3 py-2 text-[10px] text-line/70">
          <span className="rounded-full bg-brand px-3 py-1 font-bold text-foreground">
            Book
          </span>
          <span>Map</span>
          <span>Stats</span>
          <span>User</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-[470px] w-[245px] flex-col justify-between rounded-[42px] border-[5px] border-foreground bg-background p-3.5 text-foreground shadow-[-10px_24px_50px_rgba(16,31,43,0.22)] ring-2 ring-line [transform:perspective(1100px)_rotateY(-12deg)_rotateX(2deg)]">
      <div>
        <div className="flex items-center justify-between px-2 pt-0.5 text-[10px] font-semibold text-foreground">
          <span>9:41</span>
          <span className="h-4 w-16 rounded-full bg-foreground" />
          <span className="text-[9px]">5G</span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-line px-2.5 py-1 text-[10px] font-semibold text-foreground">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
            Charging Live
          </span>
          <span className="text-xs font-bold text-brand-ink">58 kW</span>
        </div>

        <div className="mt-3 rounded-2xl border border-brand/60 bg-surface p-3.5">
          <p className="text-xs font-bold text-foreground">
            Mantri Mall Charging Station
          </p>
          <p className="mt-0.5 text-[10px] text-body/75">
            Gun 2 · ₹18 / kWh
          </p>

          <div className="mt-4">
            <div className="flex justify-between text-[11px] font-semibold text-foreground">
              <span>Battery Level</span>
              <span className="text-brand-ink">78%</span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-line">
              <div className="h-full w-4/5 rounded-full bg-brand" />
            </div>
            <p className="mt-1.5 text-[10px] text-body/70">
              14 mins remaining to 80%
            </p>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-xl border border-foreground/10 bg-surface p-2.5">
            <p className="text-[9px] uppercase text-body/70">Delivered</p>
            <p className="mt-0.5 text-sm font-bold text-foreground">12.1 kWh</p>
          </div>
          <div className="rounded-xl border border-foreground/10 bg-surface p-2.5">
            <p className="text-[9px] uppercase text-body/70">Amount</p>
            <p className="mt-0.5 text-sm font-bold text-foreground">₹ 218</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-full bg-foreground px-3 py-2 text-[10px] text-line/70">
        <span>Home</span>
        <span>Map</span>
        <span className="rounded-full bg-brand px-3 py-1 font-bold text-foreground">
          Live
        </span>
        <span>User</span>
      </div>
    </div>
  );
}
