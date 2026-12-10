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
import { gsap, registerGsapPlugins } from "@/lib/gsap";

export function PracticeSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const modalCardRef = useRef<HTMLDivElement | null>(null);
  const cardInnerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const slideDirRef = useRef<1 | -1>(1);
  const prevIndexRef = useRef<number>(0);
  const hasInteractedRef = useRef<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] =
    useState<PracticeShowcase | null>(null);

  const projects = portfolioData.practiceShowcases;
  const totalCount = String(projects.length).padStart(2, "0");

  // Strict-Mode-safe ScrollTrigger entrance + subtle headline scrub depth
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
        "[data-practice-reveal]",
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Crisp 3D slide-in transition on activeIndex change (applied to inner wrapper so outer deck transform is never overridden)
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
        <div data-practice-reveal>
          <SectionFolio
            chapter="006"
            label="Practice · Selected Work"
            metaRight={`Project Archive · 01 — ${totalCount}`}
          />
        </div>

        {/* Editorial Header */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div data-practice-reveal className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="text-xs text-[#3B82F6]">
                ✦
              </span>
              <span className="folio-label text-[#94A3B8]">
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
                <span data-headline-line className="font-display block text-[clamp(3.25rem,7.6vw,6.1rem)] leading-[0.90] font-black tracking-[-0.02em] text-[#F3DEC4]">
                  THE WORK
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-headline-line className="flex flex-wrap items-baseline gap-x-4">
                  <span className="font-editorial text-[clamp(2.75rem,6.2vw,5rem)] leading-[0.88] font-light tracking-[-0.02em] italic text-[#93B4E8]">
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
            data-practice-reveal
            className="flex flex-col justify-between gap-4 border-l border-[#1E293B] pl-5 lg:col-span-5"
          >
            <p className="text-[15px] leading-[1.75] text-[#94A3B8]">
              Commercial stewardship, B2B pipeline engineering, freelance
              product delivery, and institutional knowledge governance.{" "}
              <span className="font-editorial text-[19px] italic text-[#93B4E8]">
                Cycle the deck or open any dossier to inspect scope and
                deliverables.
              </span>
            </p>
            <div className="flex items-center gap-4 text-[10.5px] font-semibold tracking-[0.18em] text-[#64748B] uppercase">
              <span className="font-display text-2xl leading-none font-black text-[#60A5FA]">
                {totalCount}
              </span>
              <span>Curated Practice Dossiers</span>
            </div>
          </div>
        </div>

        {/* Direct Index Selector Pills (Horizontally scrollable on mobile) */}
        <div
          data-practice-reveal
          role="tablist"
          aria-label="Select practice dossier"
          className="no-scrollbar -mx-5 mt-10 flex flex-nowrap items-center gap-2 overflow-x-auto border-y border-[#1E293B] px-5 py-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          <span className="folio-label mr-2 shrink-0 whitespace-nowrap text-[#64748B]">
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
                className={`inline-flex shrink-0 items-center gap-2 border px-3.5 py-2 text-[10.5px] font-semibold tracking-[0.15em] whitespace-nowrap uppercase transition-all duration-200 ${
                  isActive
                    ? "border-[#3B82F6] bg-[#3B82F6]/15 text-[#F8FAFC] shadow-[0_0_16px_rgba(59,130,246,0.22)]"
                    : "border-[#1E293B] bg-[#111827] text-[#94A3B8] hover:border-[#3B82F6]/45 hover:text-[#F8FAFC]"
                }`}
              >
                <span className="font-mono text-[#60A5FA]">
                  {project.index}
                </span>
                <span>{project.category}</span>
              </button>
            );
          })}
        </div>

        {/* Compact single-stage overlapping 3D perspective deck (fixed height — never stacks vertically) */}
        <div
          data-practice-reveal
          className="relative mt-10 sm:mt-12"
          style={{ perspective: "1600px" }}
        >
          {/* Giant ghosted type behind the deck */}
          <div
            aria-hidden="true"
            className="font-display pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 text-center text-[clamp(5rem,17vw,15rem)] leading-none font-black tracking-[-0.03em] whitespace-nowrap text-[#F3DEC4]/[0.045] select-none"
          >
            WORK <span className="text-[#3B82F6]/[0.12]">•</span> MOTION
          </div>

          <div className="relative mx-auto h-[510px] max-w-[1100px] sm:h-[445px] lg:h-[425px]">
            {projects.map((project, idx) => {
              const offset =
                (idx - activeIndex + projects.length) % projects.length;
              const isFront = offset === 0;
              const depth = Math.min(offset, 3);

              const translateY = depth * 22;
              const scale = 1 - depth * 0.055;
              const rotateX = depth * 1.6;
              const rotateZ = depth === 0 ? 0 : depth % 2 === 0 ? -1.4 : 1.4;
              const zIndex = projects.length - offset;
              const cardOpacity = isFront ? 1 : Math.max(0.65, 0.92 - depth * 0.1);

              return (
                <article
                  key={project.id}
                  onPointerMove={isFront ? handleSpotlightMove : undefined}
                  onClick={() => {
                    if (isFront) {
                      setSelectedProject(project);
                    } else {
                      selectCard(idx);
                    }
                  }}
                  style={{
                    zIndex,
                    opacity: cardOpacity,
                    transformOrigin: "50% 0%",
                    transform: `translate3d(calc(var(--deck-x-step) * ${depth}), ${translateY}px, ${-depth * 70}px) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
                    filter: isFront ? "none" : `brightness(${1 - depth * 0.05})`,
                  }}
                  className={`spotlight-surface group absolute inset-x-0 top-0 h-[430px] cursor-pointer overflow-hidden border bg-[#111827] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[370px] lg:h-[350px] ${
                    isFront
                      ? "border-[#1E293B] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)] hover:border-[#3B82F6]"
                      : "border-[#26334a] hover:border-[#3B82F6]/45"
                  }`}
                >
                  {/* Inner wrapper isolates slide/hover-tilt transforms from outer deck stacking transform */}
                  <div
                    ref={(el) => {
                      cardInnerRefs.current[idx] = el;
                    }}
                    className="flex h-full w-full flex-col transition-transform duration-300 ease-out group-hover:-translate-y-0.5 will-change-transform"
                  >
                    {/* Top Editorial Plate Strip */}
                    <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[#1E293B] bg-[#0B0F19] px-4 py-2.5 sm:px-6">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#3B82F6]">
                          {project.index}
                        </span>
                        <span className="folio-label text-[#94A3B8]">
                          MAINUL <span className="mx-1 text-[#334155]">/</span>{" "}
                          {project.category}
                        </span>
                      </div>
                      <span className="font-mono shrink-0 text-xs font-semibold tracking-[0.16em] text-[#64748B]">
                        {project.index} — {totalCount}
                      </span>
                    </div>

                    <div className="relative z-10 grid h-[calc(100%-41px)] grid-cols-1 sm:grid-cols-12">
                      {/* Visual preview frame (sm+) */}
                      <div className="relative hidden flex-col justify-between overflow-hidden border-r border-[#1E293B] bg-[#0B0F19] p-4 sm:col-span-5 sm:flex">
                        <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#1E293B] bg-[#0B0F19]">
                          <PracticeDiagram
                            variant={project.diagramKey}
                            className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                          <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 border border-[#1E293B] bg-[#0B0F19]/90 px-2 py-0.5 text-[9px] font-semibold tracking-[0.16em] text-[#F8FAFC] uppercase backdrop-blur-sm">
                            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                            <span>{project.status}</span>
                          </div>
                        </div>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] font-medium tracking-[0.14em] text-[#64748B] uppercase">
                          <span>{project.organization}</span>
                          <span>{project.timeline}</span>
                        </div>
                      </div>

                      {/* Dossier summary */}
                      <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-6">
                        <div>
                          <span className="inline-block border border-[#3B82F6]/40 bg-[#3B82F6]/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.15em] text-[#60A5FA] uppercase">
                            {project.role}
                          </span>
                          <h3 className="font-display mt-3 text-[clamp(1.7rem,3vw,2.6rem)] leading-[0.94] font-black tracking-[-0.01em] text-[#F3DEC4]">
                            {project.title}
                          </h3>
                          <p className="mt-2.5 text-[14px] leading-[1.6] text-[#94A3B8]">
                            {project.impactHook}
                          </p>
                          <div className="mt-3.5 flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="border border-[#1E293B] bg-[#0B0F19] px-2 py-1 text-[9.5px] font-semibold tracking-[0.12em] text-[#CBD5E1] uppercase"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#1E293B] pt-3.5">
                          <span className="font-editorial hidden text-[15px] italic text-[#94A3B8] lg:inline">
                            {isFront ? "Open the full dossier" : "Bring into focus"}
                          </span>
                          <button
                            id={`inspect-dossier-${project.id}`}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              selectCard(idx);
                              setSelectedProject(project);
                            }}
                            className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 border border-[#3B82F6]/60 bg-[#3B82F6]/15 px-4 py-2 text-[10.5px] font-bold tracking-[0.16em] whitespace-nowrap text-[#F8FAFC] uppercase transition-all duration-200 hover:border-[#60A5FA] hover:bg-[#3B82F6] hover:text-white sm:w-auto"
                          >
                            <span>Inspect Dossier</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Clean Deck Transport Bar (← PREV · 01 / 04 · NEXT →) */}
        <div
          data-practice-reveal
          className="mt-4 flex flex-wrap items-center justify-between gap-4 border border-[#1E293B] bg-[#111827]/85 px-4 py-4 sm:px-7"
        >
          <button
            id="practice-prev-btn"
            type="button"
            onClick={handlePrev}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[#1E293B] bg-[#0B0F19] px-4 py-2 text-[10.5px] font-bold tracking-[0.16em] text-[#F8FAFC] uppercase transition-colors hover:border-[#3B82F6] hover:text-[#60A5FA]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#3B82F6]" />
            <span>Prev</span>
          </button>

          <div className="flex items-center gap-3 sm:gap-4">
            <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#60A5FA]">
              {projects[activeIndex].index} / {totalCount}
            </span>
            <div className="flex items-center gap-1.5">
              {projects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  aria-label={`Focus dossier ${project.index}: ${project.title}`}
                  onClick={() => selectCard(idx)}
                  className={`h-1.5 transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-8 bg-[#3B82F6] shadow-[0_0_10px_rgba(59,130,246,0.85)] sm:w-10"
                      : "w-3.5 bg-[#1E293B] hover:bg-[#334155] sm:w-4"
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            id="practice-next-btn"
            type="button"
            onClick={handleNext}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[#1E293B] bg-[#0B0F19] px-4 py-2 text-[10.5px] font-bold tracking-[0.16em] text-[#F8FAFC] uppercase transition-colors hover:border-[#3B82F6] hover:text-[#60A5FA]"
          >
            <span>Next</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#3B82F6]" />
          </button>
        </div>
      </div>

      {/* SPLIT-SCREEN PROJECT DOSSIER MODAL (Full-Height Mobile inset-3 sm:inset-8 + Sticky Header + iOS Touch Scroll) */}
      {selectedProject && (
        <div
          id="project-dossier-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050811]/85 backdrop-blur-md"
        >
          <div
            ref={modalCardRef}
            onClick={(e) => e.stopPropagation()}
            className="fixed inset-3 flex flex-col overflow-hidden border border-[#1E293B] bg-[#0D1322] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)] sm:inset-8 lg:relative lg:inset-auto lg:max-h-[90svh] lg:w-full lg:max-w-[1120px]"
          >
            {/* Sticky Modal Top Header Strip */}
            <div className="sticky top-0 z-20 flex shrink-0 items-center justify-between gap-4 border-b border-[#1E293B] bg-[#0B0F19] px-4 py-3.5 sm:px-7 sm:py-4">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[#3B82F6] ring-4 ring-[#3B82F6]/20" />
                <span className="folio-label text-[#F8FAFC]">
                  Project Dossier{" "}
                  <span className="mx-1.5 text-[#334155]">/</span>{" "}
                  <span className="text-[#60A5FA]">
                    {selectedProject.index} — {totalCount}
                  </span>
                </span>
              </div>

              <button
                id="close-dossier-modal"
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project dossier"
                className="inline-flex min-h-[36px] items-center gap-2 border border-[#1E293B] bg-[#111827] px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-[#F8FAFC] uppercase transition-colors hover:border-[#3B82F6] hover:text-[#60A5FA]"
              >
                <X className="h-3.5 w-3.5" />
                <span>Close</span>
              </button>
            </div>

            {/* Split-Screen Dossier Body (Smooth iOS Touch Scroll + Lenis Prevent) */}
            <div
              data-lenis-prevent
              className="ios-touch-scroll grid flex-1 grid-cols-1 overflow-y-auto overscroll-contain lg:grid-cols-12"
            >
              {/* LEFT PANE: Visual Showcase + Architectural Metadata + Live Link CTA */}
              <div className="flex flex-col justify-between border-b border-[#1E293B] bg-[#0B0F19]/60 p-5 sm:p-7 lg:col-span-5 lg:border-r lg:border-b-0">
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#1E293B] bg-[#0B0F19]">
                    <PracticeDiagram variant={selectedProject.diagramKey} />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 border border-[#1E293B] bg-[#0B0F19]/90 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.16em] text-[#F8FAFC] uppercase">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]"
                      />
                      <span>{selectedProject.status}</span>
                    </div>
                  </div>

                  {/* Metadata Ledger */}
                  <dl className="mt-6 divide-y divide-[#1E293B] border-y border-[#1E293B] text-xs">
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="font-semibold tracking-[0.16em] text-[#64748B] uppercase">
                        Role
                      </dt>
                      <dd className="text-right font-semibold text-[#F8FAFC]">
                        {selectedProject.role}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="font-semibold tracking-[0.16em] text-[#64748B] uppercase">
                        Organization
                      </dt>
                      <dd className="text-right font-medium text-[#CBD5E1]">
                        {selectedProject.organization}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="inline-flex items-center gap-1.5 font-semibold tracking-[0.16em] text-[#64748B] uppercase">
                        <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" />
                        <span>Timeline</span>
                      </dt>
                      <dd className="text-right font-mono text-[#60A5FA]">
                        {selectedProject.timeline}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="inline-flex items-center gap-1.5 font-semibold tracking-[0.16em] text-[#64748B] uppercase">
                        <Layers className="h-3.5 w-3.5 text-[#3B82F6]" />
                        <span>Category</span>
                      </dt>
                      <dd className="text-right font-medium text-[#CBD5E1]">
                        {selectedProject.category}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* External Live Link CTA */}
                <div className="mt-6 pt-2">
                  <Magnetic className="flex w-full">
                    <a
                      href={selectedProject.liveUrl}
                      target={selectedProject.isExternal ? "_blank" : undefined}
                      rel={
                        selectedProject.isExternal
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="group flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#3B82F6] px-5 py-3.5 text-[11px] font-bold tracking-[0.18em] text-white uppercase shadow-[0_12px_28px_-10px_rgba(59,130,246,0.65)] transition-colors hover:bg-[#60A5FA]"
                    >
                      <span>Visit Live Project</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Magnetic>
                  <p className="mt-2 text-center text-[10.5px] text-[#64748B]">
                    {selectedProject.liveLabel}
                  </p>
                </div>
              </div>

              {/* RIGHT PANE: Structured Editorial Breakdown */}
              <div className="flex flex-col gap-7 p-6 sm:p-8 lg:col-span-7">
                <div>
                  <span className="font-editorial text-xl italic text-[#93B4E8]">
                    {selectedProject.category}
                  </span>
                  <h3
                    id="dossier-modal-title"
                    className="font-display mt-1.5 text-[clamp(2.2rem,4vw,3.3rem)] leading-[0.94] font-black tracking-[-0.015em] text-[#F3DEC4]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                {/* 01 / Overview */}
                <div className="border-t border-[#1E293B] pt-5">
                  <span className="folio-label text-[#3B82F6]">
                    01 / Overview
                  </span>
                  <p className="mt-3 text-[14.5px] leading-[1.75] text-[#CBD5E1]">
                    {selectedProject.description}
                  </p>
                </div>

                {/* 02 / Strategic Challenge & Solution */}
                <div className="grid grid-cols-1 gap-4 border-t border-[#1E293B] pt-5 sm:grid-cols-2">
                  <div className="border border-[#1E293B] bg-[#0B0F19]/75 p-4">
                    <span className="text-[10px] font-bold tracking-[0.18em] text-[#64748B] uppercase">
                      Strategic Challenge
                    </span>
                    <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#94A3B8]">
                      {selectedProject.challenge}
                    </p>
                  </div>

                  <div className="border border-[#3B82F6]/30 bg-[#111827] p-4">
                    <span className="text-[10px] font-bold tracking-[0.18em] text-[#60A5FA] uppercase">
                      Strategic Solution
                    </span>
                    <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#CBD5E1]">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                {/* 03 / Key Deliverables (01–03) */}
                <div className="border-t border-[#1E293B] pt-5">
                  <span className="folio-label text-[#3B82F6]">
                    02 / Key Deliverables
                  </span>
                  <ol className="mt-3 divide-y divide-[#1E293B]/80 border-b border-[#1E293B]/80">
                    {selectedProject.deliverables.map((item) => (
                      <li
                        key={item.index}
                        className="flex items-start gap-3.5 py-3 text-[13.5px] leading-[1.65] text-[#CBD5E1]"
                      >
                        <span className="font-display mt-0.5 shrink-0 text-lg leading-none font-black text-[#3B82F6]">
                          {item.index}
                        </span>
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* 04 / Tech & Discipline Stack */}
                <div>
                  <span className="folio-label text-[#64748B]">
                    03 / Stack &amp; Capabilities
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#1E293B] bg-[#0B0F19] px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#F8FAFC] uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
