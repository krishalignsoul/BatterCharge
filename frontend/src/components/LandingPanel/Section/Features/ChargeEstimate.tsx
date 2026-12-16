"use client";

import { ChargeDemo } from "./ChargeDemo";
import { useState } from "react";
import { CHARGE_ESTIMATE_DATA as data } from "@/constants";

export function ChargeEstimate() {
  const [target, setTarget] = useState<number>(data.initialTarget);
  const energy = (target - data.startPercent) * data.capacityKwh / 100;

  const cost = Number((energy * data.pricePerKwh).toFixed(2));

  return (
    <section className="relative isolate overflow-hidden border-t border-line bg-background text-foreground">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-12 xl:gap-20 lg:py-28">
        <div>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {data.titleLead} <br />{data.titleEnd} <span className="text-brand-ink">{data.titleAccent}</span>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-body">
            {data.description}
          </p>
          <div className="bc-panel mt-7 max-w-md p-5 sm:p-6">
            <label htmlFor="target-charge" className="flex items-center justify-between font-semibold">
              {data.targetLabel} <span className="text-3xl font-bold text-brand-ink">{target}%</span>
            </label>
            <input id="target-charge" type="range" min={data.startPercent} max={100} value={target}
              aria-valuetext={`${target} percent`} onChange={(event) => setTarget(event.currentTarget.valueAsNumber)}
              className="my-4 h-8 w-full cursor-pointer accent-brand-ink" />
            <output htmlFor="target-charge" className="grid grid-cols-2 border-t border-line pt-5 text-sm text-muted">
              <span>{data.energyLabel}<strong className="mt-1 block text-xl text-foreground sm:text-3xl">{Number(energy.toFixed(1))} kWh</strong></span>
              <span>{data.costLabel}<strong className="mt-1 block text-xl text-foreground sm:text-3xl">₹{cost}</strong></span>
            </output>
            <p className="mt-5 text-xs text-muted">{data.note}</p>
          </div>
        </div>
        <ChargeDemo target={target} onTargetChange={setTarget} energy={Number(energy.toFixed(1))} cost={cost} />
      </div>
    </section>
  );
}
