import React from "react";
import { portfolioData } from "@/data/portfolio";

const MARQUEE_DISCIPLINES = [
  ...portfolioData.identity.coreDomains,
  "Lead Generation",
  "Consultative Negotiation",
  "Pipeline Forecasting",
  "Records Governance",
];

function MarqueeSequence({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-8 pr-8 sm:gap-11 sm:pr-11"
    >
      {MARQUEE_DISCIPLINES.map((discipline) => (
        <div
          key={`${ariaHidden ? "dup-" : ""}${discipline}`}
          className="flex shrink-0 items-center gap-8 sm:gap-11"
        >
          <span className="font-display text-[clamp(2rem,4.4vw,3.65rem)] leading-none font-black tracking-[0.04em] whitespace-nowrap text-[#EAE2D3] transition-colors duration-300 hover:text-[#60A5FA]">
            {discipline}
          </span>
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 rotate-45 bg-[#3B82F6] shadow-[0_0_12px_rgba(59,130,246,0.55)]"
          />
        </div>
      ))}
    </div>
  );
}

export function KineticMarquee() {
  return (
    <div
      role="region"
      aria-label="Core commercial and executive disciplines"
      className="kinetic-marquee-group relative w-full overflow-hidden border-b border-[#1E293B] bg-[#111827]/75 py-5 sm:py-6"
    >
      {/* Subtle Left & Right Midnight Navy Edge Fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0B0F19] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0B0F19] to-transparent sm:w-28"
      />

      {/* Continuous Seamless Dual-Track Ribbon (Pauses on Hover) */}
      <div className="kinetic-marquee-track">
        <MarqueeSequence />
        <MarqueeSequence ariaHidden />
      </div>
    </div>
  );
}
