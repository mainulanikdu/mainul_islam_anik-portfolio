"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionFolio } from "@/components/layout/SectionFolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useSound } from "@/components/providers/SoundProvider";
import { handleSpotlightMove } from "@/lib/spotlight";
import { useSectionReveal } from "@/hooks/useSectionReveal";
import { gsap } from "@/lib/gsap";

const VELOCITY_NODES = [
  {
    step: "01",
    shortLabel: "01 QUALIFY",
    metric: "Pipeline Velocity",
    tag: "Lead Qualified",
    x: 120,
    y: 152,
    quadX: 0,
    pillLeftPct: 22,
  },
  {
    step: "02",
    shortLabel: "02 NEGOTIATE",
    metric: "Conversion Clarity",
    tag: "Deal Closed",
    x: 360,
    y: 110,
    quadX: 240,
    pillLeftPct: 39,
  },
  {
    step: "03",
    shortLabel: "03 DELIVER",
    metric: "On-Time Delivery",
    tag: "Delivery Synced",
    x: 600,
    y: 70,
    quadX: 480,
    pillLeftPct: 61,
  },
  {
    step: "04",
    shortLabel: "04 EXPAND",
    metric: "Account Retention",
    tag: "Net Expansion",
    x: 840,
    y: 30,
    quadX: 720,
    pillLeftPct: 78,
  },
] as const;

const MAIN_CURVE_D =
  "M 0 172 C 120 165, 180 142, 240 130 C 340 110, 410 102, 480 90 C 580 74, 650 60, 720 46 C 810 28, 880 22, 960 16";

const BASELINE_CURVE_D =
  "M 0 176 C 140 174, 240 167, 360 158 C 480 149, 620 140, 720 132 C 830 124, 900 118, 960 114";

// Staggered sticky offsets (literal strings so Tailwind JIT picks them up).
// Each step equals the folder header strip height (52px mobile / 60px desktop),
// so every previous tab stays crisply visible above the card folding over it.
const FOLDER_STICKY_CLASSES = [
  "top-[74px] z-10 lg:top-[96px]",
  "top-[126px] z-20 lg:top-[156px]",
  "top-[178px] z-30 lg:top-[216px]",
  "top-[230px] z-40 lg:top-[276px]",
] as const;

export function GrowthEngineSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const chartRef = useRef<HTMLDivElement | null>(null);
  const curvePathRef = useRef<SVGPathElement | null>(null);
  const beaconRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const progressClipRectRef = useRef<SVGRectElement | null>(null);
  const quadClipRectRef = useRef<SVGRectElement | null>(null);
  const dropLineRef = useRef<SVGLineElement | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const activeIndexRef = useRef<number>(0);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const { scrollTo } = useSmoothScroll();
  const { playTick } = useSound();

  // Scroll so the chosen folder card lands exactly on its sticky offset
  const scrollToCard = (idx: number) => {
    const deck = deckRef.current;
    const card = cardRefs.current[idx];
    if (!deck || !card) return;

    const gap = parseFloat(window.getComputedStyle(deck).rowGap) || 0;
    let naturalTop = deck.getBoundingClientRect().top + window.scrollY;
    for (let j = 0; j < idx; j++) {
      naturalTop += (cardRefs.current[j]?.offsetHeight ?? 0) + gap;
    }
    const stickyTop = parseFloat(window.getComputedStyle(card).top) || 0;
    scrollTo(Math.max(0, Math.round(naturalTop - stickyTop + 2)));
  };

  const handleSelectStage = (idx: number, fromDeck = false) => {
    playTick();
    activeIndexRef.current = idx;
    setActiveIndex(idx);

    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (fromDeck || isDesktop) scrollToCard(idx);
  };

  useSectionReveal(sectionRef);

  const { stages, metrics, subtitle } = portfolioData.lifecycle;
  const activeNode = VELOCITY_NODES[activeIndex] ?? VELOCITY_NODES[0];

  // Passive scroll sync: the topmost stuck folder card drives the Velocity Curve (silent, no SFX)
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;

    let rafId = 0;
    let inView = false;

    const compute = () => {
      rafId = 0;
      let next = 0;
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const stickyTop = parseFloat(window.getComputedStyle(card).top) || 0;
        if (card.getBoundingClientRect().top <= stickyTop + 4) next = i;
      });
      if (next !== activeIndexRef.current) {
        activeIndexRef.current = next;
        setActiveIndex(next);
      }
    };

    const onScroll = () => {
      if (!inView || rafId) return;
      rafId = window.requestAnimationFrame(compute);
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) onScroll();
    });
    observer.observe(deck);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Draw the main velocity curve in via GSAP strokeDashoffset when scrolled into view
  useEffect(() => {
    const chartEl = chartRef.current;
    const pathEl = curvePathRef.current;
    if (!chartEl || !pathEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const totalLen = pathEl.getTotalLength();
    gsap.set(pathEl, {
      strokeDasharray: totalLen,
      strokeDashoffset: totalLen,
    });

    let played = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !played) {
          played = true;
          gsap.to(pathEl, {
            strokeDashoffset: 0,
            duration: 1.25,
            ease: "power3.out",
            clearProps: "strokeDasharray,strokeDashoffset",
          });
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(chartEl);
    return () => observer.disconnect();
  }, []);

  // Glide the dual-ring beacon, floating telemetry pill, progressive cobalt wash & crosshair via GSAP
  useEffect(() => {
    const node = VELOCITY_NODES[activeIndex] ?? VELOCITY_NODES[0];
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const duration = prefersReducedMotion ? 0 : 0.62;

    if (beaconRef.current) {
      gsap.to(beaconRef.current, {
        left: `${(node.x / 960) * 100}%`,
        top: `${(node.y / 200) * 100}%`,
        duration,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    if (pillRef.current) {
      gsap.to(pillRef.current, {
        left: `${node.pillLeftPct}%`,
        duration,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    if (dropLineRef.current) {
      gsap.to(dropLineRef.current, {
        attr: { x1: node.x, x2: node.x, y1: node.y },
        duration,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    if (progressClipRectRef.current) {
      gsap.to(progressClipRectRef.current, {
        attr: { width: node.x },
        duration,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    if (quadClipRectRef.current) {
      gsap.to(quadClipRectRef.current, {
        attr: { x: node.quadX },
        duration,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  }, [activeIndex]);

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

      <div className="mx-auto max-w-[1480px] px-5 py-9 sm:px-8 sm:py-11 lg:px-12 lg:py-12">
        {/* Chapter Folio */}
        <div data-reveal-item>
          <SectionFolio
            chapter="03"
            label="Growth · Account Growth Engine"
            metaRight="Commercial Lifecycle · 04 Stages"
          />
        </div>

        {/* Split Layout: Sticky Header + Velocity Curve (left ~45%) · Sticky Stacking Folder Deck (right ~55%) */}
        <div className="mt-5 grid grid-cols-1 gap-6 lg:mt-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-10 xl:gap-12">
          <div className="lg:sticky lg:top-24 lg:self-start">
          <div data-reveal-item>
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
              id="growth-heading"
              className="mt-3 flex flex-col gap-1 will-change-transform"
            >
              <span className="block overflow-hidden">
                <span data-headline-line className="font-display block text-[clamp(3rem,7.2vw,5.6rem)] leading-[0.90] font-black tracking-[-0.02em] text-[#F3DEC4] lg:text-[clamp(3rem,4.6vw,4.8rem)]">
                  ACCOUNT
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-headline-line="1" className="flex flex-wrap items-baseline gap-x-4">
                  <span className="font-editorial text-[clamp(2.5rem,5.8vw,4.6rem)] leading-[0.88] font-light tracking-[-0.02em] italic text-[#93B4E8] lg:text-[clamp(2.5rem,3.8vw,4rem)]">
                    Growth
                  </span>
                  <span className="font-display text-[clamp(3rem,7.2vw,5.6rem)] leading-[0.90] font-black tracking-[-0.02em] text-[#F3DEC4] lg:text-[clamp(3rem,4.6vw,4.8rem)]">
                    ENGINE<span className="text-[#3B82F6]">.</span>
                  </span>
                </span>
              </span>
            </h2>
          </div>

          <p
            data-reveal-item
            className="mt-3.5 max-w-[58ch] text-[14.5px] leading-[1.65] text-[#94A3B8] lg:mt-4"
          >
            {subtitle}
          </p>

        {/* Interactive Account Velocity & Retention Curve (Linked live to the Folder Deck) */}
        <div
          ref={chartRef}
          data-reveal-item
          className="mt-4 overflow-hidden border border-[#1E293B] bg-[#0E1525] lg:mt-5"
        >
          {/* Telemetry Top Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E293B] bg-[#0B0F19]/85 px-4 py-2 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#3B82F6] shadow-[0_0_8px_rgba(59,130,246,0.95)]"
              />
              <span className="font-mono text-[9.5px] font-bold tracking-[0.18em] text-[#EDE3D2] uppercase sm:text-[10px]">
                Account Velocity Curve
              </span>
              <span className="hidden font-mono text-[9px] tracking-[0.14em] text-[#64748B] uppercase md:inline lg:hidden 2xl:inline">
                {"//"} Strategic vs. Baseline
              </span>
            </div>

            <div className="flex items-center gap-2 text-[9.5px] font-semibold tracking-[0.14em] uppercase sm:gap-2.5 sm:text-[10px]">
              <span className="font-mono text-[#8BB8FF]">
                {activeNode.step} · {activeNode.metric}
              </span>
              <span
                aria-hidden="true"
                className="hidden text-[#334155] sm:inline lg:hidden xl:inline"
              >
                /
              </span>
              <span className="hidden border border-[#3B82F6]/35 bg-[#3B82F6]/10 px-2 py-0.5 font-mono text-[9px] font-bold text-[#EDE3D2] sm:inline-block lg:hidden xl:inline-block">
                {activeNode.tag}
              </span>
            </div>
          </div>

          {/* Compact Swiss-Grid Interactive SVG Stage */}
          <div className="relative h-[164px] w-full sm:h-[180px] lg:h-[168px] xl:h-[184px]">
            {/* Minimal Monospace Y-Axis Grid Coordinates */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1.5 z-10 hidden flex-col justify-between py-2.5 font-mono text-[8px] tracking-[0.12em] text-[#475569] sm:flex"
            >
              <span>100%</span>
              <span>75%</span>
              <span>50%</span>
              <span>25%</span>
              <span className="opacity-0">0%</span>
            </div>

            <svg
              viewBox="0 0 960 200"
              preserveAspectRatio="none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="h-full w-full"
            >
              <defs>
                <linearGradient
                  id="vel-base-fill"
                  x1="0"
                  y1="16"
                  x2="0"
                  y2="184"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#0E1525" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient
                  id="vel-progress-fill"
                  x1="0"
                  y1="16"
                  x2="0"
                  y2="184"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.34" />
                  <stop offset="68%" stopColor="#3B82F6" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#0E1525" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient
                  id="vel-quad-fill"
                  x1="0"
                  y1="16"
                  x2="0"
                  y2="184"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#8BB8FF" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#0E1525" stopOpacity="0.0" />
                </linearGradient>
                <filter id="vel-stroke-glow" x="-5%" y="-25%" width="110%" height="150%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <clipPath id="vel-progress-clip">
                  <rect
                    ref={progressClipRectRef}
                    x="0"
                    y="0"
                    width={VELOCITY_NODES[0].x}
                    height="200"
                  />
                </clipPath>
                <clipPath id="vel-active-quad">
                  <rect
                    ref={quadClipRectRef}
                    x={VELOCITY_NODES[0].quadX}
                    y="0"
                    width="240"
                    height="200"
                  />
                </clipPath>
              </defs>

              {/* Horizontal Hairline Axis Ticks */}
              <line x1="0" y1="44" x2="960" y2="44" stroke="#1E293B" strokeDasharray="3 6" />
              <line x1="0" y1="90" x2="960" y2="90" stroke="#1E293B" strokeDasharray="3 6" />
              <line x1="0" y1="136" x2="960" y2="136" stroke="#1E293B" strokeDasharray="3 6" />
              <line x1="0" y1="182" x2="960" y2="182" stroke="#1E293B" />

              {/* 4 Vertical Quadrant Hairline Dividers */}
              <line x1="240" y1="0" x2="240" y2="182" stroke="#1E293B" />
              <line x1="480" y1="0" x2="480" y2="182" stroke="#1E293B" />
              <line x1="720" y1="0" x2="720" y2="182" stroke="#1E293B" />

              {/* Subtle Dashed Baseline Comparison Curve */}
              <path
                d={BASELINE_CURVE_D}
                stroke="#334155"
                strokeWidth="1.25"
                strokeDasharray="4 6"
                vectorEffect="non-scaling-stroke"
              />

              {/* Subtle Full-Curve Base Area Fill */}
              <path
                d={`${MAIN_CURVE_D} L 960 182 L 0 182 Z`}
                fill="url(#vel-base-fill)"
              />

              {/* Progressive Electric Cobalt Area Wash up to Active Stage */}
              <path
                d={`${MAIN_CURVE_D} L 960 182 L 0 182 Z`}
                fill="url(#vel-progress-fill)"
                clipPath="url(#vel-progress-clip)"
              />

              {/* Active Quadrant Soft Highlight */}
              <path
                d={`${MAIN_CURVE_D} L 960 182 L 0 182 Z`}
                fill="url(#vel-quad-fill)"
                clipPath="url(#vel-active-quad)"
              />

              {/* Main Velocity Curve (Scroll-In Drawn via GSAP strokeDashoffset) */}
              <path
                ref={curvePathRef}
                d={MAIN_CURVE_D}
                stroke="#3B82F6"
                strokeWidth="2.2"
                vectorEffect="non-scaling-stroke"
              />

              {/* Subtle Glowing Active Segment up to Beacon */}
              <path
                d={MAIN_CURVE_D}
                stroke="#8BB8FF"
                strokeWidth="2.4"
                filter="url(#vel-stroke-glow)"
                clipPath="url(#vel-progress-clip)"
                vectorEffect="non-scaling-stroke"
              />

              {/* Vertical Hairline Crosshair from Active Beacon */}
              <line
                ref={dropLineRef}
                x1={VELOCITY_NODES[0].x}
                y1={VELOCITY_NODES[0].y}
                x2={VELOCITY_NODES[0].x}
                y2="182"
                stroke="#8BB8FF"
                strokeOpacity="0.6"
                strokeDasharray="3 4"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Static Stage Anchor Dots (Always 1:1 Perfect Circles) */}
            {VELOCITY_NODES.map((node, idx) => (
              <span
                key={`dot-${node.step}`}
                aria-hidden="true"
                className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-[#0B0F19] transition-colors duration-300 ${
                  idx <= activeIndex
                    ? "h-2.5 w-2.5 border-[#8BB8FF]"
                    : "h-2 w-2 border-[#334155]"
                }`}
                style={{
                  left: `${(node.x / 960) * 100}%`,
                  top: `${(node.y / 200) * 100}%`,
                }}
              />
            ))}

            {/* Dual-Ring Radar Beacon Node (Crisp Core + Pulsing Outer Halo) */}
            <div
              ref={beaconRef}
              aria-hidden="true"
              className="pointer-events-none absolute z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center will-change-transform"
              style={{
                left: `${(VELOCITY_NODES[0].x / 960) * 100}%`,
                top: `${(VELOCITY_NODES[0].y / 200) * 100}%`,
              }}
            >
              <span className="absolute h-7 w-7 animate-ping rounded-full bg-[#3B82F6]/30 motion-reduce:animate-none" />
              <span className="absolute h-6 w-6 rounded-full border border-[#8BB8FF]/50 bg-[#3B82F6]/20" />
              <span className="relative h-3 w-3 rounded-full border-2 border-[#EDE3D2] bg-[#3B82F6] shadow-[0_0_14px_rgba(59,130,246,0.95)]" />
            </div>

            {/* Gliding Floating Telemetry Pill (Clamped Safely Within Bounds on Mobile) */}
            <div
              ref={pillRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 z-20 -translate-x-1/2 whitespace-nowrap border border-[#3B82F6]/45 bg-[#0E1525]/95 px-2.5 py-1 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.9)] backdrop-blur-sm will-change-transform sm:top-3 sm:px-3"
              style={{ left: `${VELOCITY_NODES[0].pillLeftPct}%` }}
            >
              <span className="font-mono text-[8.5px] font-bold tracking-[0.14em] text-[#8BB8FF] uppercase sm:text-[9.5px]">
                {activeNode.step}
              </span>
              <span className="mx-1.5 text-[#334155]">·</span>
              <span className="font-mono text-[8.5px] font-semibold tracking-[0.12em] text-[#EDE3D2] uppercase sm:text-[9.5px]">
                {activeNode.tag}
              </span>
            </div>

            {/* Interactive 4-Column Accessible Overlay Hit Targets */}
            <div className="absolute inset-0 grid grid-cols-4">
              {VELOCITY_NODES.map((node, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={node.step}
                    type="button"
                    onClick={() => handleSelectStage(idx)}
                    aria-pressed={isActive}
                    aria-label={`Select stage ${node.step}: ${node.metric}`}
                    className="group relative flex h-full w-full cursor-pointer flex-col justify-end px-2 pb-1.5 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#3B82F6] sm:px-4 sm:pb-2"
                  >
                    <span
                      className={`truncate font-mono text-[8px] font-bold tracking-[0.12em] uppercase transition-colors sm:text-[9.5px] sm:tracking-[0.14em] ${
                        isActive
                          ? "text-[#EDE3D2]"
                          : "text-[#64748B] group-hover:text-[#B8B2A6]"
                      }`}
                    >
                      {node.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

            {/* Compact 4-Cell Commercial Metrics Ledger inside sticky left column */}
            <div
              data-reveal-item
              className="mt-4 grid grid-cols-2 gap-px border border-[#1E293B] bg-[#1E293B] sm:grid-cols-4 lg:grid-cols-2"
            >
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="group flex flex-col justify-between bg-[#111827] p-3 transition-colors duration-200 hover:bg-[#161F33]"
                >
                  <span className="font-display text-[clamp(1.65rem,2.2vw,2.15rem)] leading-none font-black text-[#F3DEC4] transition-colors group-hover:text-[#60A5FA]">
                    {metric.value}
                  </span>
                  <div className="mt-1.5">
                    <span className="block text-[9.5px] font-bold tracking-[0.15em] text-[#60A5FA] uppercase">
                      {metric.label}
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-[#94A3B8]">
                      {metric.detail}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Stacking Folder Deck + Continuity Strip */}
          <div className="flex min-w-0 flex-col gap-4">
            <div
              ref={deckRef}
              data-reveal-item
              data-growth-grid
              className="relative flex flex-col gap-2.5 lg:gap-3 lg:pb-4"
            >
              {stages.map((stage, idx) => {
                const isActive = idx === activeIndex;
                const isPassed = idx < activeIndex;
                const folderName =
                  VELOCITY_NODES[idx]?.shortLabel.split(" ").slice(1).join(" ") ??
                  stage.domain;
                return (
                  <article
                    key={stage.step}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    onPointerMove={handleSpotlightMove}
                    className={`spotlight-surface group !sticky ${FOLDER_STICKY_CLASSES[idx]} flex flex-col overflow-hidden border border-[#1E293B] bg-[#0E1525] shadow-[0_-16px_40px_rgba(0,0,0,0.55)] transition-[border-color] duration-300 ${
                      isActive ? "border-t-[#3B82F6]/35" : ""
                    }`}
                  >
                    {/* Machined Folder Tab Header Strip (52px mobile / 60px desktop = exact stagger step) */}
                    <button
                      type="button"
                      onClick={() => handleSelectStage(idx, true)}
                      aria-pressed={isActive}
                      aria-label={`Open stage ${stage.step}: ${stage.title}`}
                      className="relative z-10 flex h-[52px] w-full shrink-0 items-center justify-between gap-3 border-b border-[#1E293B] bg-[#111A2E] px-4 text-left transition-colors duration-200 hover:bg-[#15203A] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#3B82F6] sm:px-5 lg:h-[60px]"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-[2px] transition-all duration-300 ${
                          isActive
                            ? "bg-[#3B82F6] shadow-[0_0_14px_rgba(59,130,246,0.9)]"
                            : "bg-transparent group-hover:bg-[#3B82F6]/40"
                        }`}
                      />

                      <span className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                        <span
                          className={`font-display text-[24px] leading-none font-black transition-colors duration-300 lg:text-[28px] ${
                            isActive
                              ? "text-[#3B82F6]"
                              : isPassed
                                ? "text-[#60A5FA]/70"
                                : "text-[#334155]"
                          }`}
                        >
                          {stage.step}
                        </span>
                        <span
                          aria-hidden="true"
                          className="font-mono text-[11px] text-[#334155]"
                        >
                          {"//"}
                        </span>
                        <span
                          className={`truncate font-mono text-[11px] font-bold tracking-[0.2em] uppercase transition-colors duration-300 sm:text-[12px] ${
                            isActive ? "text-[#EDE3D2]" : "text-[#B8B2A6]"
                          }`}
                        >
                          {folderName}
                        </span>
                        <span className="font-editorial hidden truncate text-[15px] italic text-[#93B4E8]/80 sm:inline">
                          — {stage.domain}
                        </span>
                      </span>

                      <span className="flex shrink-0 items-center gap-2.5">
                        <span className="folio-label hidden text-[#64748B] sm:inline">
                          {stage.step} / 0{stages.length}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                            isActive
                              ? "bg-[#3B82F6] shadow-[0_0_8px_rgba(59,130,246,0.95)]"
                              : "bg-[#334155]"
                          }`}
                        />
                      </span>
                    </button>

                    {/* Subtle Corner Ambient Glow on Active Folder */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                      style={{
                        background:
                          "radial-gradient(circle, rgba(59,130,246,0.16) 0%, transparent 72%)",
                      }}
                    />

                    {/* Folder Body */}
                    <div className="relative z-10 flex flex-col p-3.5 sm:p-4 lg:p-5">
                      <p className="font-editorial text-[16px] leading-none italic text-[#93B4E8] sm:hidden">
                        {stage.domain}
                      </p>
                      <h3 className="font-display mt-1 text-[clamp(1.35rem,2vw,1.9rem)] leading-[0.96] font-extrabold tracking-[0.01em] text-[#F3DEC4] sm:mt-0">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#94A3B8] sm:mt-2 sm:text-[13px] sm:leading-[1.6]">
                        {stage.description}
                      </p>

                      <div className="mt-3 border-t border-[#1E293B] pt-2.5 sm:mt-3.5 sm:pt-3">
                        <span className="text-[9.5px] font-semibold tracking-[0.18em] text-[#64748B] uppercase">
                          Operational Focus
                        </span>
                        <ol className="mt-2 flex flex-col gap-1.5">
                          {stage.focusPoints.map((point) => (
                            <li
                              key={point.index}
                              className="flex items-start gap-2 text-[12px] leading-[1.45] text-[#CBD5E1] sm:text-[12.5px] sm:leading-[1.5]"
                            >
                              <span className="mt-0.5 shrink-0 font-mono text-[10px] font-semibold text-[#3B82F6]">
                                {point.index}
                              </span>
                              <span>{point.text}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom Lifecycle Continuity Strip */}
            <div
              data-reveal-item
              className="flex flex-col gap-1 border border-[#1E293B] bg-[#111827]/70 px-4 py-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5"
            >
              <div className="no-scrollbar flex flex-nowrap items-center gap-x-2 overflow-x-auto sm:flex-wrap sm:overflow-visible sm:gap-x-3">
                {stages.map((stage, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <React.Fragment key={stage.step}>
                      <button
                        type="button"
                        onClick={() => handleSelectStage(idx, true)}
                        className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-[10px] font-semibold tracking-[0.15em] whitespace-nowrap uppercase transition-colors ${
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
                          className="h-3 w-3 shrink-0 text-[#334155]"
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
                className="editorial-link inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-[10.5px] font-bold tracking-[0.18em] text-[#F8FAFC] uppercase transition-colors hover:text-[#60A5FA]"
              >
                <span>See Career Execution</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#3B82F6]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
