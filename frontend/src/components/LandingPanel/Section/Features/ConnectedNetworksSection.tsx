"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Zap } from "lucide-react";
import { CONNECTED_NETWORKS_DATA as data, LANDING_ROUTES } from "@/constants/LandingPanel";

export function ConnectedNetworksSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="relative isolate overflow-hidden border-y border-line bg-background py-20 text-foreground sm:py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Row: Left Headline + Right Copy (matching reference layout) */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <h2 className="max-w-xl text-3xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-5xl">
            {data.headingLine1}
            <br />
            <span className="text-brand-heading">{data.headingLine2}</span>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-body sm:text-base">
            {data.description}
          </p>
        </div>

        {/* Desktop Hub-and-Spoke Diagram */}
        <div className="relative mx-auto mt-12 hidden aspect-[1120/460] w-full max-w-6xl lg:block">
          <svg
            aria-hidden="true"
            viewBox="0 0 1120 460"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {data.nodes.map((node) => {
              const active = hoveredId === node.id;
              return (
                <g key={node.id}>
                  <path
                    d={node.pathD}
                    fill="none"
                    stroke={active ? "var(--color-brand)" : "color-mix(in srgb, var(--color-brand) 34%, transparent)"}
                    strokeWidth={active ? 2.2 : 1.3}
                    className="transition-all duration-300"
                  />
                  {active ? (
                    <path
                      d={node.pathD}
                      fill="none"
                      stroke="var(--color-mint)"
                      strokeWidth={2.5}
                      strokeDasharray="10 18"
                      className="animate-[dashFlow_1.2s_linear_infinite]"
                    />
                  ) : null}
                </g>
              );
            })}

            {/* Glowing Port Dots on Center Hub Sides */}
            {[206, 230, 244, 256].map((py) => (
              <g key={py}>
                <circle cx={508} cy={py} r={3.5} fill="var(--color-brand)" />
                <circle cx={612} cy={py} r={3.5} fill="var(--color-brand)" />
              </g>
            ))}
          </svg>

          {/* Center BatterCharge Hub with Concentric Rings */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-brand/50 bg-foreground shadow-[0_0_45px_color-mix(in_srgb,_var(--color-brand)_32%,_transparent)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[22px] border border-brand/25"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-8 rounded-[28px] border border-brand/15"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-12 rounded-[34px] border border-brand/10"
              />
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/15 text-brand">
                <Zap className="h-7 w-7 fill-brand" />
              </div>
            </div>
          </div>

          {/* Surrounding Network Nodes */}
          {data.nodes.map((node) => {
            const active = hoveredId === node.id;
            return (
              <div
                key={node.id}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  left: `${(node.x / 1120) * 100}%`,
                  top: `${(node.y / 460) * 100}%`,
                }}
                className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-default text-center"
              >
                <div
                  className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border transition-all duration-300 ${
                    active
                      ? "-translate-y-1 border-brand bg-body shadow-[0_0_24px_color-mix(in_srgb,_var(--color-brand)_35%,_transparent)]"
                      : "border-surface/10 bg-body/95 shadow-[0_8px_20px_color-mix(in_srgb,_var(--color-foreground)_35%,_transparent)]"
                  }`}
                >
                  <span className="text-sm font-extrabold tracking-tight text-mint group-hover:text-brand">
                    {node.shortMark}
                  </span>
                </div>
                <p className="mt-2 whitespace-nowrap text-[11px] font-medium text-body transition-colors group-hover:text-brand-ink">
                  {node.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Tablet / Mobile Responsive Layout */}
        <div className="mt-10 lg:hidden">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-brand/50 bg-foreground shadow-[0_0_32px_color-mix(in_srgb,_var(--color-brand)_30%,_transparent)]">
            <Zap className="h-7 w-7 fill-brand text-brand" />
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {data.nodes.map((node) => (
              <div
                key={node.id}
                className="flex flex-col items-center rounded-2xl border border-surface/10 bg-body/90 p-3 text-center"
              >
                <span className="text-sm font-extrabold tracking-tight text-mint group-hover:text-brand">
                  {node.shortMark}
                </span>
                <span className="mt-1.5 text-[11px] font-medium text-line/80">
                  {node.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Pill CTA */}
        <div className="mt-10 text-center lg:mt-8">
          <Link
            href={LANDING_ROUTES.FIND_NEAR_BY}
            className="inline-flex items-center gap-2.5 rounded-full bg-surface px-6 py-3 text-xs font-semibold text-foreground shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand hover:text-foreground sm:text-sm"
          >
            {data.ctaLabel}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
