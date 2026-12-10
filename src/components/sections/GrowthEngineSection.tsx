"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionFolio } from "@/components/layout/SectionFolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { handleSpotlightMove } from "@/lib/spotlight";
import { gsap, registerGsapPlugins } from "@/lib/gsap";

export function GrowthEngineSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    registerGsapPlugins();

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;


    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-folio-rule]",
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 0.8,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 92%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-headline-line]",
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power4.out",
          immediateRender: false,
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 92%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-growth-reveal]",
        { y: 40, scale: 0.97, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 92%",
            once: true,
          },
        }
      );

      // Subtle scroll-scrubbed headline depth on desktop
      if (window.innerWidth >= 1024 && headlineRef.current) {
        gsap.fromTo(
          headlineRef.current,
          { y: 18 },
          {
            y: -18,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionEl,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }

      gsap.fromTo(
        "[data-growth-pillar]",
        { y: 40, scale: 0.97, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: "[data-growth-grid]",
            start: "top 92%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { stages, metrics, subtitle } = portfolioData.lifecycle;

  return (
    <section
      ref={sectionRef}
      id="lifecycle"
      aria-labelledby="growth-heading"
      className="relative overflow-x-clip border-b border-[#1E293B] bg-[#0B0F19]"
    >
      {/* Subtle Architectural Chapter Watermark */}
      <div
        aria-hidden="true"
        className="font-display pointer-events-none absolute top-24 right-6 hidden text-[clamp(14rem,24vw,26rem)] leading-none font-black tracking-[-0.06em] text-[#F3DEC4]/[0.02] select-none lg:block"
      >
        03
      </div>

      <div className="mx-auto max-w-[1480px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        {/* Chapter Folio */}
        <div data-growth-reveal>
          <SectionFolio
            chapter="03"
            label="Growth · Account Growth Engine"
            metaRight="Commercial Lifecycle · 04 Stages"
          />
        </div>

        {/* Asymmetric Editorial Header + Commercial Metrics Ledger */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div data-growth-reveal className="lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="text-xs text-[#3B82F6]">
                ✦
              </span>
              <span className="folio-label text-[#94A3B8]">
                Commercial Architecture{" "}
                <span className="mx-1 text-[#334155]">/</span> Methodology
              </span>
            </div>

            <h2
              ref={headlineRef}
              id="growth-heading"
              className="mt-4 flex flex-col gap-1 will-change-transform"
            >
              <span className="block overflow-hidden">
                <span data-headline-line className="font-display block text-[clamp(3.25rem,7.6vw,6.1rem)] leading-[0.90] font-black tracking-[-0.02em] text-[#F3DEC4]">
                  ACCOUNT
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-headline-line className="flex flex-wrap items-baseline gap-x-4">
                  <span className="font-editorial text-[clamp(2.75rem,6.2vw,5rem)] leading-[0.88] font-light tracking-[-0.02em] italic text-[#93B4E8]">
                    Growth
                  </span>
                  <span className="font-display text-[clamp(3.25rem,7.6vw,6.1rem)] leading-[0.90] font-black tracking-[-0.02em] text-[#F3DEC4]">
                    ENGINE<span className="text-[#3B82F6]">.</span>
                  </span>
                </span>
              </span>
            </h2>
          </div>

          <div data-growth-reveal className="flex flex-col gap-6 lg:col-span-6">
            <p className="max-w-[58ch] text-[15.5px] leading-[1.75] text-[#94A3B8]">
              {subtitle}
            </p>

            {/* 4-Cell Commercial Metrics Strip (1px #1E293B Hairline Grid) */}
            <div className="grid grid-cols-2 gap-px border border-[#1E293B] bg-[#1E293B] sm:grid-cols-4">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="group flex flex-col justify-between bg-[#111827] p-4 transition-colors duration-200 hover:bg-[#161F33]"
                >
                  <span className="font-display text-[clamp(1.9rem,2.6vw,2.45rem)] leading-none font-black text-[#F3DEC4] transition-colors group-hover:text-[#60A5FA]">
                    {metric.value}
                  </span>
                  <div className="mt-3">
                    <span className="block text-[10px] font-bold tracking-[0.16em] text-[#60A5FA] uppercase">
                      {metric.label}
                    </span>
                    <span className="mt-0.5 block text-[11.5px] leading-snug text-[#94A3B8]">
                      {metric.detail}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Architectural 4-Column Process Pillars (01–04) */}
        <div
          data-growth-grid
          className="mt-12 grid grid-cols-1 gap-px border border-[#1E293B] bg-[#1E293B] md:grid-cols-2 xl:grid-cols-4"
        >
          {stages.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={stage.step}
                data-growth-pillar
                onPointerMove={handleSpotlightMove}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`spotlight-surface group relative flex cursor-pointer flex-col justify-between overflow-hidden p-6 transition-colors duration-300 sm:p-7 ${
                  isActive
                    ? "bg-[#111827]"
                    : "bg-[#0B0F19] hover:bg-[#111827]/85"
                }`}
              >
                {/* Top Electric Cobalt Active Rail */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] transition-all duration-300 ${
                    isActive
                      ? "bg-[#3B82F6] shadow-[0_0_14px_rgba(59,130,246,0.9)]"
                      : "bg-transparent group-hover:bg-[#3B82F6]/50"
                  }`}
                />

                {/* Subtle Corner Ambient Glow on Active Pillar */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                  }`}
                  style={{
                    background:
                      "radial-gradient(circle, rgba(59,130,246,0.18) 0%, transparent 72%)",
                  }}
                />

                <div className="relative z-10">
                  {/* Index + Stage Ratio */}
                  <div className="flex items-center justify-between border-b border-[#1E293B] pb-4">
                    <span
                      className={`font-display text-4xl leading-none font-black transition-colors duration-200 ${
                        isActive
                          ? "text-[#3B82F6]"
                          : "text-[#334155] group-hover:text-[#60A5FA]"
                      }`}
                    >
                      {stage.step}
                    </span>

                    <span className="folio-label text-[#64748B]">
                      {stage.step} / 0{stages.length}
                    </span>
                  </div>

                  {/* Domain Accent in Instrument Serif Italic */}
                  <p className="font-editorial mt-5 text-[19px] leading-none italic text-[#93B4E8]">
                    {stage.domain}
                  </p>

                  {/* Stage Title */}
                  <h3 className="font-display mt-2 text-[clamp(1.7rem,2.2vw,2.15rem)] leading-[0.96] font-extrabold tracking-[0.01em] text-[#F3DEC4]">
                    {stage.title}
                  </h3>

                  {/* Stage Narrative */}
                  <p className="mt-3.5 text-[13.5px] leading-[1.68] text-[#94A3B8]">
                    {stage.description}
                  </p>
                </div>

                {/* Operational Focus Deliverables */}
                <div className="relative z-10 mt-6 border-t border-[#1E293B] pt-5">
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-[#64748B] uppercase">
                    Operational Focus
                  </span>

                  <ol className="mt-3 flex flex-col gap-2.5">
                    {stage.focusPoints.map((point) => (
                      <li
                        key={point.index}
                        className="flex items-start gap-2.5 text-[13px] leading-[1.55] text-[#CBD5E1]"
                      >
                        <span className="mt-0.5 shrink-0 font-mono text-[10.5px] font-semibold text-[#3B82F6]">
                          {point.index}
                        </span>
                        <span>{point.text}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Lifecycle Continuity Strip */}
        <div
          data-growth-reveal
          className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-[#1E293B] bg-[#111827]/70 px-5 py-4 sm:px-6"
        >
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {stages.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <React.Fragment key={stage.step}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                      isActive
                        ? "text-[#60A5FA]"
                        : "text-[#64748B] hover:text-[#F8FAFC]"
                    }`}
                  >
                    <span className="font-mono text-[#3B82F6]">
                      {stage.step}
                    </span>
                    <span>{stage.domain}</span>
                  </button>
                  {idx < stages.length - 1 && (
                    <ArrowRight
                      className="h-3 w-3 text-[#334155]"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <a
            href="#experience"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#experience", -64);
            }}
            className="editorial-link inline-flex shrink-0 items-center gap-1.5 py-0.5 text-[10.5px] font-bold tracking-[0.18em] text-[#F8FAFC] uppercase transition-colors hover:text-[#60A5FA]"
          >
            <span>See Career Execution</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-[#3B82F6]"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
