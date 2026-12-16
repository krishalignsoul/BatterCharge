import { MapPin, PlugZap, Zap } from "lucide-react";
import { CHARGING_FEATURES } from "@/constants/LandingPanel";
import { BookingScreen, LiveScreen, PhoneFrame } from "@/components/LandingPanel/common/AppPreview";

type Screen = (typeof CHARGING_FEATURES)[number]["screen"];

function NearbyScreen() {
  return (
    <>
      <h4 className="text-base font-bold">Chargers near you</h4>
      <div className="relative mt-3 overflow-hidden rounded-2xl bg-line">
        <svg viewBox="0 0 210 140" fill="none">
          <path d="M0 20L56 0L70 45L0 62ZM140 140L150 90L210 100V140" fill="var(--color-mint)" />
          <path d="M0 116L220 40M42 150L16 0M83 0L121 150M200 0L149 150M0 65L124 20L220 44M63 140L212 89" stroke="var(--color-surface)" strokeWidth="6" />
          <path d="M75 89L119 74L111 46" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <circle cx="75" cy="89" r="6" fill="currentColor" stroke="var(--color-surface)" strokeWidth="2" />
        </svg>
        <MapPin className="absolute top-[16%] left-[47%] fill-brand text-foreground" />
        <MapPin size={18} className="absolute top-[64%] left-[75%] fill-surface" />
      </div>
      {["Mantri Mall", "Orion Mall"].map((name, i) => (
        <div key={name} className="mt-2 rounded-xl border border-line bg-surface p-3">
          <div className="flex justify-between text-xs font-bold">
            {name}<span>{i ? "3.4" : "0.8"} km</span>
          </div>
          <p className="mt-1 text-[11px] font-semibold text-brand-ink">
            {i ? "1 port free · 22 kW" : "2 ports free · 60 kW"}
          </p>
        </div>
      ))}
    </>
  );
}

function ConnectorScreen() {
  return (
    <>
      <h4 className="text-base font-bold">Choose a connector</h4>
      <p className="mt-1 text-xs text-muted">Mantri Mall Charging Station</p>
      {[
        ["CCS2", "60 kW DC", "₹18"],
        ["Type 2", "22 kW AC", "₹12"],
        ["CHAdeMO", "50 kW DC", "₹16"],
      ].map(([plug, speed, rate], index) => (
        <div key={plug} className={`mt-3 flex items-center gap-2 rounded-xl border p-3 text-xs font-bold ${index === 0 ? "border-brand bg-lime-wash" : "border-line bg-surface"}`}>
          <PlugZap size={20} className="text-brand-ink" />
          <div>{plug}<p className="mt-1 text-[10px] font-medium text-muted">{speed}</p></div>
          <span className="ml-auto">{rate}<span className="text-[9px]"> / kWh</span></span>
        </div>
      ))}
      <div className="mt-4 rounded-xl bg-brand py-3 text-center text-xs font-bold">View available slots</div>
    </>
  );
}

function TripScreen() {
  return (
    <>
      <h4 className="text-base font-bold">Trip planner</h4>
      <div className="mt-3 rounded-2xl bg-foreground p-4 text-background">
        <p className="text-lg font-bold">145 km · 3h 10m</p>
        <p className="mt-1 text-xs">110 km range · 1 charging stop</p>
      </div>
      <div className="mt-3 rounded-2xl border border-line bg-surface p-4">
        {[
          ["Bengaluru", "Start · 9:00 AM"],
          ["Maddur", "60 kW DC · Charge 20 min"],
          ["Mysuru", "Arrive · 12:10 PM"],
        ].map(([place, detail], i) => (
          <div key={place} className="relative ml-2 border-l-2 border-brand pb-6 pl-5 last:border-transparent last:pb-0">
            <span className="absolute top-0 -left-[11px] grid size-5 place-items-center rounded-full bg-brand">
              {i === 1 ? <Zap size={14} /> : <span className="size-2 rounded-full bg-surface" />}
            </span>
            <p className="text-sm font-bold">{place}</p>
            <p className="mt-1 text-[10px] text-muted">{detail}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function WalletScreen() {
  return (
    <>
      <h4 className="text-base font-bold">My wallet</h4>
      <div className="mt-3 rounded-2xl bg-foreground p-4 text-background">
        <p className="text-xs">Available balance</p>
        <p className="mt-1 text-3xl font-bold">₹132</p>
        <div className="mt-4 rounded-xl bg-brand py-2 text-center text-xs font-bold text-foreground">+ Add money via UPI</div>
      </div>
      <p className="mt-5 text-xs font-bold">Recent transactions</p>
      <div className="mt-2 divide-y divide-line rounded-xl bg-surface px-3 text-xs font-bold">
        <div className="py-3"><span className="float-right">−₹218</span>Mantri Mall
          <p className="mt-1 text-[10px] text-brand-ink">View receipt →</p>
        </div>
        <div className="py-3"><span className="float-right text-brand-ink">+₹350</span>UPI top-up</div>
      </div>
    </>
  );
}

const screens = {
  nearby: { tab: "Map", Content: NearbyScreen },
  connectors: { tab: "Book", Content: ConnectorScreen },
  trip: { tab: "Map", Content: TripScreen },
  booking: { tab: "Book", Content: BookingScreen },
  live: { tab: "Live", Content: LiveScreen },
  wallet: { tab: "Wallet", Content: WalletScreen },
};

export function FeaturePhone({ screen }: { screen: Screen }) {
  return (
    <PhoneFrame tab={screens[screen].tab}>
      <div className="grid">
        {CHARGING_FEATURES.map(({ screen: key }) => {
          const { Content } = screens[key];
          return (
            <div
              key={key}
              className={`col-start-1 row-start-1 min-w-0 motion-safe:transition-[opacity,scale] motion-safe:duration-300 motion-safe:ease-out ${
                screen === key ? "scale-100 opacity-100" : "scale-[0.98] opacity-0"
              }`}
            >
              <div className="mt-4">
                <Content />
              </div>
            </div>
          );
        })}
      </div>
    </PhoneFrame>
  );
}
