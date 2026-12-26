import LocationSearchBar from "./LocationSearchBar";
import { FIND_NEARBY_DATA } from "@/content/LandingPanel/FindNearby/findNearby";

type MapSearchProps = {
  loading: boolean;
  error: string | null;
  onSearch: (location: string) => void;
};

export default function MapSearchSection({ loading, error, onSearch }: MapSearchProps) {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute -inset-x-[25%] -inset-y-12 -z-10 rounded-[50%] lg:-inset-y-24 lg:-left-[55%] lg:-right-[24%]"
        style={{
          background: "radial-gradient(ellipse closest-side, var(--color-background) 42%, color-mix(in srgb, var(--color-background) 90%, transparent) 60%, transparent 100%)",
        }}
      />
      <h1 className="mb-3 text-[clamp(1.25rem,5.8vw,2rem)] font-bold leading-[1.08] tracking-[-0.04em] lg:mb-4 lg:text-h1 lg:[@media(max-height:680px)]:text-h3">
        {FIND_NEARBY_DATA.titleLead}{" "}
        <span className="lg:block">{FIND_NEARBY_DATA.titleAccent}</span>
      </h1>
      <p className="mb-6 hidden max-w-[370px] text-paragraph font-medium leading-relaxed lg:[@media(min-height:681px)]:block">
        {FIND_NEARBY_DATA.subtitle}
      </p>
      <div className="pointer-events-auto">
        <LocationSearchBar
          buttonLabel={FIND_NEARBY_DATA.buttonLabel}
          loading={loading}
          error={error}
          onSearch={onSearch}
        />
      </div>
    </>
  );
}
