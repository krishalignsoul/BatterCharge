import { featurePhoneContent } from "@/content/LandingPanel/Features/featurePhone";
import {
  ArrowLeft,
  ArrowUpRight,
  BatteryFull,
  Bell,
  Car,
  ChartNoAxesColumn,
  Check,
  Heart,
  History,
  LocateFixed,
  MapPin,
  Navigation,
  PlugZap,
  Route,
  Search,
  Signal,
  SlidersHorizontal,
  UserRound,
  Wifi,
  X,
  Zap,
} from "lucide-react";
import { CHARGING_FEATURES } from "@/content/LandingPanel/Features/featureList";

type Screen = (typeof CHARGING_FEATURES)[number]["screen"];
const card = "rounded-[24px] bg-surface p-4 shadow-panel";
const row = "flex items-center gap-3";
const selected = "bg-foreground text-surface";
const pill = "rounded-full px-4 py-3 text-center font-medium";
const badge = "rounded-lg bg-mint px-2 py-1 text-xs text-brand-ink";
const circle = "grid size-11 shrink-0 place-items-center rounded-full border border-line bg-surface";

function Tabs({ labels }: { labels: readonly string[] }) {
  return (
    <div className="flex rounded-full bg-surface p-1 shadow-panel">
      {labels.map((label, i) => (
        <span key={label} className={`${pill} flex-1 text-sm ${i === 0 ? selected : ""}`}>
          {label}
        </span>
      ))}
    </div>
  );
}

function Header({ title }: { title: string }) {
  return (
    <div className="relative flex h-12 items-center justify-center text-lg font-medium">
      <span className={`${circle} absolute left-0`}>
        <ArrowLeft size={20} />
      </span>
      {title}
    </div>
  );
}

function Recent({ items }: { items: readonly (readonly string[])[] }) {
  return (
    <>
      <p className="mb-3 mt-5 font-medium">{featurePhoneContent.recentSearches}</p>
      <div className="rounded-3xl bg-surface px-3 shadow-panel">
        {items.map(([name, detail]) => (
          <div key={name} className={`${row} h-[62px]`}>
            <span className={circle}>
              <History size={18} />
            </span>
            <div className="flex-1 font-medium">
              {name}
              <p className="text-xs font-normal text-muted">{detail}</p>
            </div>
            <ArrowUpRight size={17} />
          </div>
        ))}
      </div>
    </>
  );
}

function Nearby() {
  return (
    <>
      <div className="absolute inset-x-0 top-0 h-[480px] bg-mist">
        <svg viewBox="0 0 390 480" fill="none">
          <path fill="var(--color-mint)" d="M215 16L390 0V109L246 130Z" />
          <path fill="var(--color-line)" d="M0 340Q105 290 212 365T390 340V480H0Z" />
          <g stroke="var(--color-surface)" strokeWidth="13">
            <path d="M77 0L139 480M280 0L245 480M0 88L390 140M0 240L390 200" />
            <path strokeWidth="7" d="M0 328L239 0M240 380L390 154M195 40L326 370M0 164L204 186M130 284L240 300" />
          </g>
        </svg>
        {[
          [80, 190],
          [205, 250],
          [315, 170],
          [300, 305],
        ].map(([x, y], i) => (
          <span
            key={x}
            style={{ left: x, top: y }}
            className={`absolute grid -translate-1/2 place-items-center rounded-full border-2 border-surface shadow-floating ${i === 3 ? "size-12 bg-brand" : "size-8 bg-foreground text-brand"}`}
          >
            <Zap size={17} fill="currentColor" />
          </span>
        ))}
        <span className="absolute left-28 top-[310px] size-5 rounded-full border-2 border-surface bg-foreground ring-[16px] ring-foreground/10" />
      </div>
      <div className="relative flex gap-2">
        <div className={`${row} flex-1 rounded-full bg-surface px-4 text-sm text-muted shadow-panel`}>
          <Search size={18} />
          {featurePhoneContent.searchStation}
        </div>
        {[SlidersHorizontal, Heart, Bell].map((Icon, i) => (
          <span key={i} className="grid size-[52px] place-items-center rounded-3xl bg-surface shadow-panel">
            <Icon size={19} />
          </span>
        ))}
      </div>
      <div className="absolute inset-x-0 top-[450px] h-full rounded-t-[32px] bg-background px-4 pt-3 shadow-floating">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line" />
        <div className={card}>
          <div className={row}>
            <span className={circle}>
              <Zap />
            </span>
            <div className="text-lg font-medium">
              {featurePhoneContent.station}<p className="text-sm text-muted">{featurePhoneContent.stationInfo}</p>
            </div>
          </div>
          <div className="my-4 grid grid-cols-3 divide-x divide-line rounded-2xl border border-line py-3 text-center">
            <div className="text-brand-ink">
              {featurePhoneContent.availableCount}<p className="text-xs">{featurePhoneContent.available}</p>
            </div>
            <div>
              {featurePhoneContent.price}<p className="text-xs">{featurePhoneContent.perKwh}</p>
            </div>
            <div>
              {featurePhoneContent.power}<p className="text-xs">{featurePhoneContent.connector}</p>
            </div>
          </div>
          <div className={`${row} text-sm`}>
            <span className="mr-auto text-brand-ink">{featurePhoneContent.reliable}</span>
            <Navigation className="size-10 rounded-full bg-brand p-2" />
            <span className={`${pill} ${selected}`}>{featurePhoneContent.bookNow}</span>
          </div>
        </div>
      </div>
    </>
  );
}

function StationSearch() {
  return (
    <>
      <div className={row}>
        <div className={`${row} flex-1 rounded-full border border-line bg-surface p-4 text-sm text-muted`}>
          <Search size={18} />
          {featurePhoneContent.searchPrompt}
        </div>
        <span className={circle}>
          <X />
        </span>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {featurePhoneContent.searchTypes.map((name, i) => {
          const Icon = [Zap, MapPin, ChartNoAxesColumn, PlugZap][i];
          return (
            <div
              key={name}
              className={`grid justify-items-center gap-1 rounded-2xl border border-line py-2 text-xs ${i ? "bg-surface" : selected}`}
            >
              <Icon size={19} />
              {name}
            </div>
          );
        })}
      </div>
      <Recent
        items={featurePhoneContent.searchResults}
      />
    </>
  );
}

function Filters() {
  return (
    <div className="absolute inset-0 bg-foreground/40 pt-[88px]">
      <div className="h-full rounded-t-[32px] bg-surface pt-3">
        <div className="mx-auto h-1 w-10 rounded-full bg-line" />
        <div className="relative py-5 text-center text-lg font-medium">
          <X className="absolute left-5" />
          {featurePhoneContent.filters}
        </div>
        <div className="flex border-y border-line">
          <div className="w-[136px] divide-y divide-line border-r border-line text-sm text-muted">
            {featurePhoneContent.filterCategories.map((name) => (
              <p
                key={name}
                className="flex h-[51px] items-center px-4 first:border-l-4 first:border-brand first:font-medium first:text-foreground"
              >
                {name}
              </p>
            ))}
          </div>
          <div className="flex-1 p-4 font-medium">
            {featurePhoneContent.selectVehicle}
            <p className="my-3 text-xs font-normal text-muted">{featurePhoneContent.vehicleHelp}</p>
            <div className="grid grid-cols-2 gap-2 text-center text-xs">
              {featurePhoneContent.vehicles.map((name) => (
                <div key={name} className="rounded-2xl border border-line py-3 first:border-brand first:bg-mint">
                  <Car className="mx-auto mb-2 size-9 rounded-full bg-surface p-2" />
                  {name}
                  <p className="mt-1 text-muted">{featurePhoneContent.connectorType}</p>
                </div>
              ))}
              <div className="rounded-2xl border border-dashed border-line py-6">
                ＋<p>{featurePhoneContent.addVehicle}</p>
              </div>
            </div>
          </div>
        </div>
        <Actions left="Clear all" right="Apply Now" />
      </div>
    </div>
  );
}

function Planner() {
  return (
    <>
      <div className={`${row} mb-5 justify-between text-[28px]`}>
        {featurePhoneContent.tripPlanner}
        <History />
      </div>
      <Tabs labels={featurePhoneContent.tripTabs} />
      <div className={`${card} my-4`}>
        <div className={`${row} border-b border-line pb-3`}>
          <LocateFixed className="size-10 rounded-full bg-mint p-2" />
          <div>
            <p className="text-xs text-muted">{featurePhoneContent.startingPoint}</p>{featurePhoneContent.currentLocation}
          </div>
        </div>
        <div className={`${row} pt-3`}>
          <span className={circle}>
            <MapPin size={18} />
          </span>
          <div>
            <p className="text-xs text-muted">{featurePhoneContent.destination}</p>{featurePhoneContent.destinationPrompt}
          </div>
        </div>
      </div>
      <div className={`${card} ${row}`}>
        <span className={circle}>
          <Car size={18} />
        </span>
        <div>
          <p className="text-xs text-muted">{featurePhoneContent.primaryVehicle}</p>
          <span className="text-2xl">{featurePhoneContent.range}</span> <small>{featurePhoneContent.rangeStatus}</small>
        </div>
        <span className="ml-auto text-sm text-brand-ink">{featurePhoneContent.modify}</span>
      </div>
      <Recent
        items={featurePhoneContent.recentTrips}
      />
    </>
  );
}

function Routes() {
  return (
    <div className="absolute inset-x-0 top-14 rounded-t-[32px] bg-surface p-4 shadow-floating">
      <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-line" />
      <div className={`${row} mb-6 text-xl font-medium`}>
        {featurePhoneContent.suggestedRoutes}<span className={badge}>{featurePhoneContent.stops}</span>
        <Route className="ml-auto" />
      </div>
      <Tabs labels={featurePhoneContent.routeTabs} />
      <div className="ml-3 mt-5 border-l-2 border-dashed border-brand pl-5">
        <div className="flex justify-between">
          {featurePhoneContent.origin}<small>{featurePhoneContent.startTime}</small>
        </div>
        <p className="text-sm text-brand-ink">{featurePhoneContent.initialCharge}</p>
        {featurePhoneContent.distances.map((distance) => (
          <div key={distance}>
            <p className="py-5 text-sm text-muted">↓ {distance}</p>
            <div className="relative rounded-3xl border border-line p-3">
              <Zap className="absolute -left-9 top-0 size-7 rounded-full bg-foreground p-1 text-surface" />
              <span className={badge}>{featurePhoneContent.chargingStop}</span>
              <div className={`${row} my-4 font-medium`}>
                {featurePhoneContent.stationName}
                <Navigation className="ml-auto size-10 rounded-full bg-brand p-2" />
              </div>
              <div className="flex justify-between text-sm">
                <div>
                  {featurePhoneContent.arrivalTime}<p>{featurePhoneContent.arrival}</p>
                </div>
                <div>
                  {featurePhoneContent.batteryLevel}<p>{featurePhoneContent.battery}</p>
                </div>
                <div>
                  {featurePhoneContent.remainingRange}<p>{featurePhoneContent.rangeLeft}</p>
                </div>
              </div>
              <div className="my-4 rounded-xl bg-mist p-3 font-medium text-brand-ink">
                {featurePhoneContent.chargeTime}<p className="text-xs text-muted">{featurePhoneContent.chargePrice}</p>
              </div>
              <div className={`${row} justify-between text-sm`}>
                {featurePhoneContent.reliable}<span className={`${pill} ${selected}`}>{featurePhoneContent.bookNow}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Connector({ index = 1, booking = false }) {
  return (
    <div className={`${row} rounded-2xl border p-3 ${index === 1 ? "border-brand bg-mint" : "border-line"}`}>
      <span className={circle}>
        <PlugZap size={18} />
      </span>
      <div className="text-sm font-medium">
        {featurePhoneContent.chargerPrefix}{index} · {index === 3 ? featurePhoneContent.typeTwo : featurePhoneContent.connectorType}
        <p className="text-xs font-normal text-muted">{index === 3 ? featurePhoneContent.acPower : featurePhoneContent.dcPower}</p>
      </div>
      <span className={`${badge} ml-auto`}>{booking ? featurePhoneContent.change : index === 3 ? featurePhoneContent.inUse : featurePhoneContent.available}</span>
    </div>
  );
}

function Actions({ left, right }: { left: string; right: string }) {
  return (
    <div className="absolute inset-x-0 bottom-0 flex gap-3 rounded-t-3xl bg-surface px-4 pb-10 pt-4 shadow-floating">
      <span className={`${pill} flex-1 border border-line`}>{left}</span>
      <span className={`${pill} ${selected} flex-1`}>{right}</span>
    </div>
  );
}

function Details() {
  return (
    <>
      <Header title="" />
      <div className={`${card} my-4`}>
        <Navigation className="float-right size-11 rounded-full bg-brand p-3" />
        <p className="text-[22px] font-medium">{featurePhoneContent.stationName}</p>
        <p className="mb-3 text-sm text-muted">{featurePhoneContent.stationRating}</p>
        <span className={badge}>{featurePhoneContent.availability}</span> <small>{featurePhoneContent.openingHours}</small>
      </div>
      <Tabs labels={featurePhoneContent.stationTabs} />
      <div className="my-4 flex gap-2">
        {featurePhoneContent.chargerFilters.map((label) => (
          <span key={label} className={`${pill} bg-surface text-sm first:bg-foreground first:text-surface`}>
            {label}
          </span>
        ))}
      </div>
      <div className={`${card} space-y-3`}>
        <div className="flex justify-between font-medium">
          {featurePhoneContent.charger}<span>{featurePhoneContent.pricePerKwh}</span>
        </div>
        {[1, 2, 3].map((index) => (
          <Connector key={index} index={index} />
        ))}
      </div>
      <Actions left="CCS2 · 30 kW" right={featurePhoneContent.bookingTitle} />
    </>
  );
}

function Booking() {
  return (
    <>
      <Header title={featurePhoneContent.bookingTitle} />
      <div className={`${card} my-4`}>
        <div className={`${row} mb-3`}>
          <Zap />
          <div>
            {featurePhoneContent.stationName}<p className="text-xs text-muted">{featurePhoneContent.stationPrice}</p>
          </div>
        </div>
        <Connector booking />
      </div>
      <div className="mb-3 flex justify-between font-medium">
        {featurePhoneContent.selectDate}<small>{featurePhoneContent.month}</small>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {featurePhoneContent.days.map((day, i) => (
          <div
            key={day}
            className={`rounded-2xl border border-line py-2 text-center text-lg ${i === 1 ? selected : "bg-surface"}`}
          >
            <p className="text-xs">{day}</p>
            {11 + i}
          </div>
        ))}
      </div>
      <p className="my-4 font-medium">{featurePhoneContent.availableTimes}</p>
      <div className="grid grid-cols-4 gap-2">
        {Array.from({ length: 16 }, (_, i) => {
          const hour = 8 + Math.floor(i / 2);
          const booked = [1, 3, 10].includes(i);
          return (
            <span
              key={i}
              className={`rounded-xl border border-line py-2 text-center text-xs ${booked ? "bg-mist text-muted line-through" : i === 5 ? selected : "bg-surface"}`}
            >
              {hour > 12 ? hour - 12 : hour}:{i % 2 ? "30" : "00"} {hour < 12 ? "AM" : "PM"}
            </span>
          );
        })}
      </div>
      <p className="mt-4 rounded-2xl bg-mint p-3 text-sm text-brand-ink">
        {featurePhoneContent.cancellationPolicy}
      </p>
      <Actions left="Sat, 10:30 AM" right="Continue" />
    </>
  );
}

function AddEV() {
  return (
    <>
      <Header title={featurePhoneContent.addEv} />
      <p className="my-4 text-sm text-muted">{featurePhoneContent.addVehicleHelp}</p>
      <p className="font-medium">{featurePhoneContent.registrationLabel}</p>
      <div className="my-2 rounded-2xl border border-line bg-surface p-4 text-muted">{featurePhoneContent.registrationExample}</div>
      <small>{featurePhoneContent.registrationHint}</small>
      <div className="my-4 text-center text-sm text-muted">{featurePhoneContent.or}</div>
      <p className="font-medium">{featurePhoneContent.chooseVehicle}</p>
      <div className={`${row} my-3 rounded-full border border-line bg-surface p-4 text-muted`}>
        <Search size={18} />
        {featurePhoneContent.modelSearch}
      </div>
      <div className="mb-3 flex gap-2">
        {featurePhoneContent.brands.map((name) => (
          <span
            key={name}
            className="rounded-full border border-line bg-surface px-4 py-2 text-sm first:bg-foreground first:text-surface"
          >
            {name}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {featurePhoneContent.models.map(([name, range]) => (
          <div
            key={name}
            className="rounded-3xl border border-line bg-surface py-4 text-center text-sm font-medium"
          >
            <Car className="mx-auto mb-1 size-14 fill-mint text-brand-ink" strokeWidth={1.4} />
            {name}
            <p className="mt-1 text-xs font-normal text-muted">{featurePhoneContent.rangeLabel} {range} {featurePhoneContent.distanceUnit}</p>
          </div>
        ))}
      </div>
      <Actions left="Cancel" right="Proceed" />
    </>
  );
}

function Activity() {
  return (
    <>
      <div className="flex items-center justify-between">
        <div className="text-[28px]">
          {featurePhoneContent.activity}<p className="text-xs text-muted">{featurePhoneContent.activityDetails}</p>
        </div>
        <span className={`${pill} border border-line text-sm`}>{featurePhoneContent.period}</span>
      </div>
      <div className="my-4 grid grid-cols-2 gap-3">
        {featurePhoneContent.metrics.map((name, i) => (
          <div key={name} className={card}>
            <ArrowUpRight className="float-right" />
            {i ? <ChartNoAxesColumn /> : <Zap />}
            <p className="mb-2 mt-5 text-sm text-muted">{name}</p>
            <div className="text-[36px]">
              {i ? (
                "₹2,450"
              ) : (
                <>
                  {featurePhoneContent.energy} <small className="text-sm">{featurePhoneContent.energyUnit}</small>
                </>
              )}
            </div>
            <div className="h-1.5 rounded-full bg-mist">
              <div className={`h-full rounded-full bg-brand ${i ? "w-1/2" : "w-2/3"}`} />
            </div>
          </div>
        ))}
      </div>
      <Tabs labels={featurePhoneContent.activityTabs} />
      {featurePhoneContent.stations.map((name) => (
        <div key={name} className={`${card} mt-4 space-y-4`}>
          <div className={row}>
            <span className={circle}>
              <Zap size={18} />
            </span>
            <div className="font-medium">
              {name}
              <p className="mt-1 text-xs text-muted">
                <span className={badge}>
                  <Check className="inline" size={13} /> {featurePhoneContent.confirmed}
                </span>{" "}
                {featurePhoneContent.reference}
              </p>
            </div>
          </div>
          <p className="text-sm">{featurePhoneContent.bookingTime}</p>
          <p className="text-sm">{featurePhoneContent.bookingCharger}</p>
          <div className="grid grid-cols-3 gap-2">
            {featurePhoneContent.reservation.map(([value, label]) => (
              <div key={label} className="rounded-xl bg-mist p-2 font-medium">
                {value}
                <p className="text-xs text-muted">{label}</p>
              </div>
            ))}
          </div>
          <div className={row}>
            <span className={`${pill} border border-line`}>{featurePhoneContent.directions}</span>
            <span className={`${pill} ${selected} flex-1`}>{featurePhoneContent.viewDetails}</span>
          </div>
        </div>
      ))}
    </>
  );
}

const screens = {
  6: Nearby,
  8: StationSearch,
  15: Filters,
  17: Planner,
  29: Routes,
  35: Details,
  39: Booking,
  55: AddEV,
  61: Activity,
};

export default function FeaturePhone({ screen, active }: { screen: Screen; active?: boolean }) {
  return (
    <div className="bc-phone-frame relative h-[483px] w-[229px] overflow-hidden rounded-[36px] border-[5px] border-foreground bg-background text-foreground shadow-[-10px_24px_50px_color-mix(in_srgb,_var(--color-foreground)_22%,_transparent)] ring-2 ring-line">
      {/* Scale the entire 390 × 844 prototype together so each screen shares the same frame. */}
      <div className="relative h-[844px] w-[390px] origin-top-left scale-[0.56]">
        <div className="absolute inset-x-8 top-4 z-10 flex items-center gap-2 font-semibold">
          <span className="mr-auto">{featurePhoneContent.clock}</span>
          <Signal size={18} />
          <Wifi size={18} />
          <BatteryFull size={20} />
        </div>
        {CHARGING_FEATURES.map(({ screen: key }) => {
          if (active !== undefined && key !== screen) return null;
          const Content = screens[key];
          return (
            <div
              key={key}
              className={`absolute inset-0 overflow-hidden px-4 pt-[58px] motion-safe:transition-[opacity,scale] motion-safe:duration-300 ${key === screen && active !== false ? "opacity-100" : "scale-[0.98] opacity-0"}`}
            >
              <Content />
              {(key === 6 || key === 17 || key === 61) && (
                <div className="absolute inset-x-4 bottom-7 flex justify-between rounded-full bg-surface p-2.5 shadow-floating">
                  {[MapPin, Route, ChartNoAxesColumn, UserRound].map((Icon, i) => (
                    <span
                      key={i}
                      className={`grid size-[52px] place-items-center rounded-full ${[6, 17, 61][i] === key ? selected : "bg-mist"}`}
                    >
                      <Icon size={21} />
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        <div className="absolute inset-x-0 bottom-2 mx-auto h-[5px] w-[136px] rounded-full bg-foreground" />
      </div>
    </div>
  );
}
