"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionFolio } from "@/components/layout/SectionFolio";
import { handleSpotlightMove } from "@/lib/spotlight";
import { useSound } from "@/components/providers/SoundProvider";
import { useSectionReveal } from "@/hooks/useSectionReveal";
import { gsap } from "@/lib/gsap";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const { playTick } = useSound();

  const roles = portfolioData.experience.roles;
  const activeRole = roles[activeIndex];
  const totalCount = String(roles.length).padStart(2, "0");

  useSectionReveal(sectionRef);

  // Smooth transition on active role tab switch (never locks at opacity 0)
  useEffect(() => {
    const panelEl = panelRefs.current[activeIndex];
    if (!panelEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelEl,
        { y: 12, opacity: 0.25 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.42,
          ease: "power3.out",
          clearProps: "opacity,transform",
        }
      );
    }, panelEl);

    return () => ctx.revert();
  }, [activeIndex]);

  const handleSelectRole = (idx: number) => {
    playTick();
    setActiveIndex(idx);
  };

  const handlePrev = () => {
    playTick();
    setActiveIndex((prev) => (prev === 0 ? roles.length - 1 : prev - 1));
  };

  const handleNext = () => {
    playTick();
    setActiveIndex((prev) => (prev === roles.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-x-clip border-b border-[#1E293B] bg-[#0B0F19]"
    >
      {/* Subtle Architectural Chapter Watermark */}
      <div
        aria-hidden="true"
        className="font-display pointer-events-none absolute top-24 right-6 hidden text-[clamp(14rem,24vw,26rem)] leading-none font-black tracking-[-0.06em] text-[#F3DEC4]/[0.02] select-none lg:block"
      >
        05
      </div>

      <div className="mx-auto max-w-[1480px] px-5 py-9 sm:px-8 sm:py-11 lg:px-12 lg:py-12">
        {/* Chapter Folio */}
        <div data-reveal-item>
          <SectionFolio
            chapter="05"
            label="Experience · Career Trajectory"
            metaRight={`Professional Chapters · 01 — ${totalCount}`}
          />
        </div>

        {/* Editorial Spread Header */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:mt-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div data-reveal-item className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="text-xs text-[#3B82F6]">
                ✦
              </span>
              <span className="folio-label text-[#94A3B8]">
                The Journey <span className="mx-1 text-[#334155]">/</span>{" "}
                Professional Chapters
              </span>
            </div>

            <h2 id="experience-heading" className="mt-3 flex flex-col gap-1">
              <span className="block overflow-hidden">
                <span data-headline-line className="font-display block text-[clamp(3rem,7.2vw,5.6rem)] leading-[0.90] font-black tracking-[-0.02em] text-[#F3DEC4]">
                  CAREER
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-headline-line="1" className="flex flex-wrap items-baseline gap-x-4">
                  <span className="font-editorial text-[clamp(2.5rem,5.8vw,4.6rem)] leading-[0.88] font-light tracking-[-0.02em] italic text-[#93B4E8]">
                    in
                  </span>
                  <span className="font-display text-[clamp(3rem,7.2vw,5.6rem)] leading-[0.90] font-black tracking-[-0.02em] text-[#F3DEC4]">
                    PROGRESS<span className="text-[#3B82F6]">.</span>
                  </span>
                </span>
              </span>
            </h2>
          </div>

          <div
            data-reveal-item
            className="border-l border-[#1E293B] pl-5 lg:col-span-5"
          >
            <p className="text-[14.5px] leading-[1.65] text-[#94A3B8]">
              {portfolioData.experience.subtitle}{" "}
              <span className="font-editorial text-[18px] italic text-[#93B4E8]">
                Three chapters, one enduring focus: measurable commercial
                outcomes.
              </span>
            </p>
          </div>
        </div>

        {/* Interactive Showcase Frame (Inspired by shajedulkabir.me #experience) */}
        <div
          data-reveal-item
          className="relative mt-5 overflow-hidden border border-[#1E293B] bg-[#111827]"
        >
          {/* Ambient Electric Cobalt Atmospheric Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(59,130,246,0.16) 0%, rgba(29,78,216,0.04) 48%, transparent 72%)",
            }}
          />

          {/* Top Bar Inside Showcase */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#1E293B] bg-[#0B0F19]/65 px-4 py-2.5 sm:px-7">
            <span className="folio-label text-[#94A3B8]">
              MAINUL <span className="mx-1 text-[#334155]">/</span> Professional
              Chapters
            </span>
            <div className="flex items-center gap-3">
              <span className="folio-label text-[#64748B]">
                Select to Explore
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#3B82F6]"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* 12-Column Interactive Split: Active Role Dossier (7 cols) + Role Tabs (5 cols) */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT: Active Role Detail Panel (Uniform-Height CSS Grid Lock) */}
            <div className="grid p-4 sm:p-6 lg:col-span-7 lg:border-r lg:border-[#1E293B] lg:p-7">
              {roles.map((role, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={role.id}
                    ref={(el) => {
                      panelRefs.current[idx] = el;
                    }}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 flex flex-col justify-between ${
                      isActive
                        ? "pointer-events-auto relative z-10 opacity-100"
                        : "pointer-events-none invisible select-none"
                    }`}
                  >
                    <div>
                      {/* Eyebrow + Badge + Period */}
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="folio-label text-[#60A5FA]">
                          {role.index} / Professional Experience
                        </span>
                        <span className="border border-[#3B82F6]/40 bg-[#3B82F6]/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#60A5FA] uppercase">
                          {role.badge}
                        </span>
                      </div>

                      {/* Company / Chapter Display Title */}
                      <h3 className="font-display mt-3 text-[clamp(2.15rem,4.4vw,3.4rem)] leading-[0.92] font-black tracking-[-0.015em] text-[#F3DEC4]">
                        {role.company}
                      </h3>

                      {/* Italic Role Subtitle + Dates + Location */}
                      <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <span className="font-editorial text-[clamp(1.35rem,2.1vw,1.8rem)] leading-tight italic text-[#93B4E8]">
                          {role.role}
                        </span>
                        <span className="folio-label text-[#94A3B8]">
                          {role.period}
                        </span>
                        {role.location && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B]">
                            <MapPin
                              className="h-3 w-3 text-[#3B82F6]"
                              aria-hidden="true"
                            />
                            <span>{role.location}</span>
                          </span>
                        )}
                      </div>

                      {/* Executive Role Summary */}
                      <p className="mt-3 max-w-[58ch] text-[14px] leading-[1.62] text-[#94A3B8]">
                        {role.summary}
                      </p>

                      {/* Numbered Selected Contributions */}
                      <div className="mt-4 border-t border-[#1E293B] pt-4">
                        <span className="folio-label text-[#64748B]">
                          Selected Contributions &amp; Impact
                        </span>

                        <ol className="mt-2.5 divide-y divide-[#1E293B]/80 border-b border-[#1E293B]/80">
                          {role.highlights.map((highlight) => (
                            <li
                              key={highlight.index}
                              className="flex items-start gap-3 py-2 text-[13.5px] leading-[1.55] text-[#CBD5E1]"
                            >
                              <span className="font-display mt-0.5 shrink-0 text-base leading-none font-black text-[#3B82F6]">
                                {highlight.index}
                              </span>
                              <span>{highlight.text}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    {/* Deliverables / Focus Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {role.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#1E293B] bg-[#0B0F19] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#94A3B8] uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* RIGHT / MOBILE BOTTOM: Compact 3-Column Selector Strip on Mobile, Vertical Stack on Desktop */}
            <div
              role="tablist"
              aria-label="Career chapters"
              className="grid grid-cols-3 divide-x divide-[#1E293B] border-t border-[#1E293B] lg:col-span-5 lg:flex lg:flex-col lg:divide-x-0 lg:divide-y lg:border-t-0"
            >
              {roles.map((role, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={role.id}
                    id={`experience-tab-${role.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onPointerMove={handleSpotlightMove}
                    onClick={() => handleSelectRole(idx)}
                    className={`spotlight-surface group relative flex flex-1 flex-col justify-between overflow-hidden p-3.5 text-left transition-all duration-300 sm:p-5 lg:p-7 ${
                      isActive
                        ? "bg-[#0B0F19]/95"
                        : "bg-[#111827] hover:bg-[#161F33]"
                    }`}
                  >
                    {/* Glowing Electric Cobalt Active Indicator (Top bar on mobile, Left rail on desktop) */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-[2.5px] transition-all duration-300 lg:inset-x-auto lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[3px] ${
                        isActive
                          ? "bg-[#3B82F6] shadow-[0_0_16px_rgba(59,130,246,0.95)]"
                          : "bg-transparent group-hover:bg-[#3B82F6]/45"
                      }`}
                    />

                    <div className="relative z-10 flex w-full items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[10.5px] font-bold tracking-[0.14em] sm:text-xs sm:tracking-[0.18em] ${
                          isActive
                            ? "text-[#60A5FA]"
                            : "text-[#64748B] group-hover:text-[#94A3B8]"
                        }`}
                      >
                        {role.index} / {totalCount}
                      </span>

                      <span className="hidden text-[10px] font-semibold tracking-[0.14em] text-[#64748B] uppercase lg:inline">
                        {role.period}
                      </span>
                    </div>

                    <div className="relative z-10 mt-2.5 lg:mt-4">
                      <span
                        className={`font-display block text-[clamp(1.1rem,3vw,1.35rem)] leading-[0.98] font-extrabold tracking-[0.01em] transition-colors lg:text-[clamp(1.65rem,2.3vw,2.15rem)] lg:leading-[0.95] ${
                          isActive
                            ? "text-[#F8FAFC]"
                            : "text-[#CBD5E1] group-hover:text-[#F8FAFC]"
                        }`}
                      >
                        {role.company}
                      </span>

                      <span
                        className={`font-editorial mt-1 hidden text-[17px] italic transition-colors lg:block ${
                          isActive ? "text-[#60A5FA]" : "text-[#94A3B8]"
                        }`}
                      >
                        {role.role}
                      </span>
                    </div>

                    <div className="relative z-10 mt-3 hidden items-center justify-between pt-2 lg:flex">
                      <span className="text-[10px] font-semibold tracking-[0.14em] text-[#64748B] uppercase">
                        {role.badge}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isActive
                            ? "translate-x-0.5 -translate-y-0.5 text-[#3B82F6]"
                            : "text-[#334155] group-hover:text-[#60A5FA]"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Chapter Transport Bar (← PREVIOUS · 01 / 03 Progress · NEXT →) */}
          <div className="relative z-10 flex flex-nowrap items-center justify-between gap-2 border-t border-[#1E293B] bg-[#0B0F19]/80 px-3 py-3.5 sm:gap-4 sm:px-8 sm:py-4">
            <button
              id="experience-prev-btn"
              type="button"
              onClick={handlePrev}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 border border-[#1E293B] bg-[#111827] px-3 py-2 text-[11px] font-bold tracking-[0.12em] whitespace-nowrap text-[#F8FAFC] uppercase transition-colors hover:border-[#3B82F6] hover:text-[#60A5FA] sm:gap-2 sm:px-4 sm:text-xs sm:tracking-[0.16em]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[#3B82F6]" />
              <span>Previous</span>
            </button>

            {/* Segmented Electric Cobalt Progress Bar */}
            <div className="flex min-w-0 flex-col items-center sm:flex-row sm:gap-3">
              <span className="font-mono text-[11px] font-bold tracking-[0.14em] whitespace-nowrap text-[#60A5FA] sm:text-xs sm:tracking-[0.16em]">
                {activeRole.index} / {totalCount}
              </span>
              <div className="flex items-center">
                {roles.map((role, idx) => (
                  <button
                    key={role.id}
                    type="button"
                    aria-label={`View chapter ${role.index}: ${role.company}`}
                    onClick={() => handleSelectRole(idx)}
                    className="group flex min-h-[40px] items-center justify-center px-1 py-3"
                  >
                    <span
                      className={`block h-1.5 transition-all duration-300 ${
                        idx === activeIndex
                          ? "w-6 bg-[#3B82F6] shadow-[0_0_10px_rgba(59,130,246,0.85)] sm:w-10"
                          : "w-2.5 bg-[#1E293B] group-hover:bg-[#334155] sm:w-4"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <button
              id="experience-next-btn"
              type="button"
              onClick={handleNext}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 border border-[#1E293B] bg-[#111827] px-3 py-2 text-[11px] font-bold tracking-[0.12em] whitespace-nowrap text-[#F8FAFC] uppercase transition-colors hover:border-[#3B82F6] hover:text-[#60A5FA] sm:gap-2 sm:px-4 sm:text-xs sm:tracking-[0.16em]"
            >
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#3B82F6]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
