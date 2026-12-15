import { AppPreview } from "../AppPreview";
import { CHARGING_FEATURES, FEATURE_LIST_DATA as data } from "@/constants";

export function FeatureListSection() {
  return (
    <section className="mx-auto max-w-7xl border-t border-line px-5 py-16 sm:px-8 lg:py-24">
      <h2 className="text-center text-3xl font-bold tracking-tight sm:text-5xl">
        {data.titleLead} <span className="text-brand-heading">{data.titleAccent}</span>
      </h2>
      <div className="mt-12 grid items-center gap-8 sm:grid-cols-2 lg:grid-cols-[1fr_300px_1fr] lg:gap-14">
        <div aria-hidden="true" className="hidden place-items-center lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:grid">
          <AppPreview stepIndex={1} />
        </div>
        {CHARGING_FEATURES.map(({ icon: Icon, title, text }, index) => (
          <div key={title} className={`flex gap-4 ${index % 2 === 0 ? "lg:flex-row-reverse lg:text-right" : ""}`}>
            <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line bg-surface text-brand-ink">
              <Icon size={23} aria-hidden />
            </span>
            <div>
              <h3 className="text-xl font-bold tracking-tight">{title}</h3>
              <p className="mt-2 leading-relaxed text-body/85">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
