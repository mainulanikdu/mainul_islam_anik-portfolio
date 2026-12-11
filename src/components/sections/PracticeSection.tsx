"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Layers,
  X,
} from "lucide-react";
import { portfolioData, type PracticeShowcase } from "@/data/portfolio";
import { SectionFolio } from "@/components/layout/SectionFolio";
import { PracticeDiagram } from "@/components/visuals/PracticeDiagrams";
import { Magnetic } from "@/components/ui/Magnetic";
import { handleSpotlightMove } from "@/lib/spotlight";
import { useSectionReveal } from "@/hooks/useSectionReveal";
import { gsap } from "@/lib/gsap";

export function PracticeSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const modalCardRef = useRef<HTMLDivElement | null>(null);
  const cardInnerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const slideDirRef = useRef<1 | -1>(1);
  const prevIndexRef = useRef<number>(0);
  const hasInteractedRef = useRef<boolean>(false);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const didSwipeRef = useRef<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] =
    useState<PracticeShowcase | null>(null);

  const projects = portfolioData.practiceShowcases;
  const totalCount = String(projects.length).padStart(2, "0");

  useSectionReveal(sectionRef);

  // Crisp 3D slide-in transition on activeIndex change
  useEffect(() => {
    if (!hasInteractedRef.current) {
      prevIndexRef.current = activeIndex;
      return;
    }

    const incomingEl = cardInnerRefs.current[activeIndex];
    const outgoingEl = cardInnerRefs.current[prevIndexRef.current];
    const dir = slideDirRef.current;
    prevIndexRef.current = activeIndex;

    const ctx = gsap.context(() => {
      if (incomingEl) {
        gsap.fromTo(
          incomingEl,
          { x: dir * 110, y: 16, rotateY: dir * -9, scale: 0.95 },
          {
            x: 0,
            y: 0,
            rotateY: 0,
            scale: 1,
            duration: 0.56,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }
      if (outgoingEl && outgoingEl !== incomingEl) {
        gsap.fromTo(
          outgoingEl,
          { x: 0 },
          {
            x: -dir * 52,
            duration: 0.24,
            yoyo: true,
            repeat: 1,
            ease: "power2.inOut",
            clearProps: "transform",
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [activeIndex]);

  // Modal Escape key, body scroll lock, and crisp GSAP entrance
  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let ctx: gsap.Context | undefined;
    if (!prefersReducedMotion && modalCardRef.current) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          modalCardRef.current,
          { y: 18, scale: 0.975, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.34,
            ease: "power3.out",
            clearProps: "opacity,transform",
          }
        );
      }, modalCardRef);
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      ctx?.revert();
    };
  }, [selectedProject]);

  const selectCard = (nextIdx: number) => {
    if (nextIdx === activeIndex) return;
    hasInteractedRef.current = true;
    slideDirRef.current = nextIdx > activeIndex ? 1 : -1;
    setActiveIndex(nextIdx);
  };

  const handlePrev = () => {
    hasInteractedRef.current = true;
    slideDirRef.current = -1;
    setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    hasInteractedRef.current = true;
    slideDirRef.current = 1;
    setActiveIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
    didSwipeRef.current = false;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) {
      return;
    }

    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    const dy = e.changedTouches[0].clientY - touchStartYRef.current;

    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      didSwipeRef.current = true;
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="practice"
      aria-labelledby="practice-heading"
      className="relative overflow-x-clip border-b border-[#1E293B] bg-[#0B0F19]"
    >
      {/* Subtle Giant Architectural Watermark Behind Deck */}
      <div
        aria-hidden="true"
        className="font-display pointer-events-none absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 text-[clamp(10rem,20vw,22rem)] leading-none font-black tracking-[-0.04em] whitespace-nowrap text-[#F3DEC4]/[0.02] select-none lg:block"
      >
        WORK IN MOTION
      </div>

      <div className="mx-auto max-w-[1480px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        {/* Chapter Folio */}
        <div data-reveal-item>
          <SectionFolio
            chapter="006"
            label="Practice · Selected Work"
            metaRight={`Project Archive · 01 — ${totalCount}`}
          />
        </div>

        {/* Editorial Header */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div data-reveal-item className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="text-xs text-[#3B82F6]">
                ✦
              </span>
              <span className="folio-label text-[#B8B2A6]">
                Selected Practice{" "}
                <span className="mx-1 text-[#334155]">/</span> Verified Dossiers
              </span>
            </div>

            <h2
              ref={headlineRef}
              id="practice-heading"
              className="mt-4 flex flex-col gap-1 will-change-transform"
            >
              <span className="block overflow-hidden">
                <span
                  data-headline-line
                  className="font-display block text-[clamp(3.25rem,7.6vw,6.1rem)] leading-[0.90] font-black tracking-[-0.02em] text-[#F3DEC4]"
                >
                  THE WORK
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  data-headline-line="1"
                  className="flex flex-wrap items-baseline gap-x-4"
                >
                  <span className="font-editorial text-[clamp(2.75rem,6.2vw,5rem)] leading-[0.88] font-light tracking-[-0.02em] italic text-[#8BB8FF]">
                    in
                  </span>
                  <span className="font-display text-[clamp(3.25rem,7.6vw,6.1rem)] leading-[0.90] font-black tracking-[-0.02em] text-[#F3DEC4]">
                    MOTION<span className="text-[#3B82F6]">.</span>
                  </span>
                </span>
              </span>
            </h2>
          </div>

          <div
            data-reveal-item
            className="flex flex-col justify-between gap-4 border-l border-[#1E293B] pl-5 lg:col-span-5"
          >
            <p className="text-[15px] leading-[1.75] text-[#B8B2A6]">
              Commercial stewardship, B2B pipeline engineering, freelance
              product delivery, and institutional knowledge governance.{" "}
              <span className="font-editorial text-[19px] italic text-[#8BB8FF]">
                Swipe or cycle the deck to inspect scope and deliverables.
              </span>
            </p>
            <div className="flex items-center gap-4 text-[10.5px] font-semibold tracking-[0.18em] text-[#8E887E] uppercase">
              <span className="font-display text-2xl leading-none font-black text-[#60A5FA]">
                {totalCount}
              </span>
              <span>Curated Practice Dossiers</span>
            </div>
          </div>
        </div>

        {/* Direct Index Selector Pills (Horizontally scrollable on mobile) */}
        <div
          data-reveal-item
          role="tablist"
          aria-label="Select practice dossier"
          className="no-scrollbar -mx-5 mt-10 flex flex-nowrap items-center gap-2 overflow-x-auto border-y border-[#1E293B] px-5 py-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          <span className="folio-label mr-2 shrink-0 whitespace-nowrap text-[#8E887E]">
            Archive Index /
          </span>
          {projects.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => selectCard(idx)}
                className={`inline-
