"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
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
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useSound } from "@/components/providers/SoundProvider";
import { handleSpotlightMove } from "@/lib/spotlight";
import { useSectionReveal } from "@/hooks/useSectionReveal";
import { gsap } from "@/lib/gsap";

const DRAG_THRESHOLD_PX = 8;

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

function shortestDelta(cardIdx: number, virtualIdx: number, count: number) {
  let d = mod(cardIdx - virtualIdx, count);
  if (d > count / 2) d -= count;
  return d;
}

export function PracticeSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const orbitRef = useRef<HTMLDivElement | null>(null);
  const watermarkRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const modalCardRef = useRef<HTMLDivElement | null>(null);

  // Continuous unwrapped virtual index & target for seamless circular wrapping
  const virtualIndexRef = useRef<number>(0);
  const targetIndexRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const isInViewRef = useRef<boolean>(false);

  // Pointer drag / touch swipe state
  const pointerDownRef = useRef<boolean>(false);
  const pointerIdRef = useRef<number | null>(null);
  const dragLockedRef = useRef<"none" | "horizontal" | "vertical">("none");
  const dragStartXRef = useRef<number>(0);
  const dragStartYRef = useRef<number>(0);
  const dragStartVirtualRef = useRef<number>(0);
  const lastPointerXRef = useRef<number>(0);
  const lastPointerTimeRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const didDragRef = useRef<boolean>(false);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] =
    useState<PracticeShowcase | null>(null);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const projects = portfolioData.practiceShowcases;
  const count = projects.length;
  const totalCount = String(count).padStart(2, "0");

  useSectionReveal(sectionRef);

  const { lockScroll, unlockScroll } = useSmoothScroll();
  const { playTick } = useSound();

  // Compute and apply curved 3D cylindrical arc transforms directly to card DOM nodes (60fps, zero React re-render overhead)
  const applyCylinderTransforms = useCallback(
    (vIdx: number) => {
      const stageEl = stageRef.current;
      const stageW = stageEl ? stageEl.clientWidth : 1024;
      const viewportW =
        typeof window !== "undefined" ? window.innerWidth : stageW;
      const isMobile = viewportW < 640;
      const isTablet = viewportW >= 640 && viewportW < 1024;

      const cardW = isMobile
        ? Math.min(280, Math.round(viewportW * 0.72))
        : isTablet
          ? Math.min(680, Math.round(stageW * 0.82))
          : Math.min(760, Math.round(stageW * 0.7));

      const spreadX = isMobile
        ? Math.round(cardW * 0.63)
        : isTablet
          ? cardW * 0.5
          : cardW * 0.58;
      const maxAngle = isMobile ? 38 : isTablet ? 38 : 42;
      const depthZ = isMobile ? 105 : isTablet ? 220 : 270;

      for (let i = 0; i < count; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;

        const d = shortestDelta(i, vIdx, count);
        const absD = Math.abs(d);

        const angleDeg = -d * maxAngle;
        const tx = Math.sin(d * (Math.PI / 2.25)) * spreadX;
        const tz = (Math.cos(Math.min(absD, 2) * (Math.PI / 2)) - 1) * depthZ;
        const scale = Math.max(0.72, 1 - absD * (isMobile ? 0.16 : 0.13));
        const opacity =
          absD >= 1.65
            ? isMobile
              ? 0.12
              : 0.16
            : Math.max(0.24, 1 - absD * (isMobile ? 0.28 : 0.42));
        const zIndex = Math.round(40 - absD * 14);

        card.style.width = `${cardW}px`;
        card.style.transform = `translate3d(calc(-50% + ${tx.toFixed(1)}px), 0px, ${tz.toFixed(1)}px) rotateY(${angleDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(zIndex);
        card.style.pointerEvents = absD > 1.5 ? "none" : "auto";
      }
    },
    [count]
  );

  // Smooth spring/lerp animation loop toward targetIndexRef
  const startSettleLoop = useCallback(() => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const diff = targetIndexRef.current - virtualIndexRef.current;

      if (prefersReducedMotion || Math.abs(diff) < 0.0025) {
        virtualIndexRef.current = targetIndexRef.current;
        applyCylinderTransforms(virtualIndexRef.current);
        rafRef.current = null;
        return;
      }

      virtualIndexRef.current += diff * 0.14;
      applyCylinderTransforms(virtualIndexRef.current);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [applyCylinderTransforms, prefersReducedMotion]);

  // Navigate cleanly along the shortest circular path
  const goToCard = useCallback(
    (nextIdx: number, userTriggered = true) => {
      const normalizedNext = mod(nextIdx, count);
      const currentMod = mod(Math.round(targetIndexRef.current), count);
      const delta = shortestDelta(normalizedNext, currentMod, count);

      if (delta === 0 && normalizedNext === activeIndex) {
        startSettleLoop();
        return;
      }

      if (userTriggered) playTick();
      targetIndexRef.current = Math.round(targetIndexRef.current) + delta;
      setActiveIndex(normalizedNext);
      startSettleLoop();
    },
    [activeIndex, count, playTick, startSettleLoop]
  );

  const stepBy = useCallback(
    (step: number, userTriggered = true) => {
      if (userTriggered) playTick();
      targetIndexRef.current = Math.round(targetIndexRef.current) + step;
      setActiveIndex(mod(targetIndexRef.current, count));
      startSettleLoop();
    },
    [count, playTick, startSettleLoop]
  );

  const handlePrev = useCallback(() => stepBy(-1, true), [stepBy]);
  const handleNext = useCallback(() => stepBy(1, true), [stepBy]);

  const openProjectModal = useCallback(
    (project: PracticeShowcase) => {
      playTick();
      setSelectedProject(project);
    },
    [playTick]
  );

  // Initial layout & resize sync
  useEffect(() => {
    applyCylinderTransforms(virtualIndexRef.current);

    const onResize = () => applyCylinderTransforms(virtualIndexRef.current);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [applyCylinderTransforms]);

  // Passive scroll-linked 3D stage orbit + watermark parallax (NO scroll-hijacking, silent)
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const resetDrift = () => {
      if (orbitRef.current) orbitRef.current.style.transform = "";
      if (watermarkRef.current) {
        watermarkRef.current.style.transform = "translate3d(0px, -50%, 0px)";
      }
    };

    if (prefersReducedMotion) {
      resetDrift();
      return;
    }

    let driftRaf = 0;

    const updateScrollDrift = () => {
      driftRaf = 0;
      const rect = sectionEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
      const progress = Math.max(-1, Math.min(1, centerOffset / (vh * 0.85)));

      if (orbitRef.current) {
        const orbitDeg = progress * 4.2;
        const liftY = progress * -8;
        orbitRef.current.style.transform = `translate3d(0px, ${liftY.toFixed(1)}px, 0px) rotateY(${orbitDeg.toFixed(2)}deg)`;
      }
      if (watermarkRef.current) {
        const shiftX = progress * -52;
        watermarkRef.current.style.transform = `translate3d(${shiftX.toFixed(1)}px, -50%, 0px)`;
      }
    };

    const onScroll = () => {
      if (!isInViewRef.current || driftRaf) return;
      driftRaf = window.requestAnimationFrame(updateScrollDrift);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) onScroll();
      },
      { threshold: 0.01 }
    );
    observer.observe(sectionEl);

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScrollDrift();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (driftRaf) window.cancelAnimationFrame(driftRaf);
    };
  }, [prefersReducedMotion]);

  // Modal Escape key, body & Lenis scroll lock, and crisp GSAP entrance
  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lockScroll();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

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
      unlockScroll();
      window.removeEventListener("keydown", onKeyDown);
      ctx?.revert();
    };
  }, [selectedProject, lockScroll, unlockScroll, prefersReducedMotion]);

  // Unified Pointer Drag & Touch Swipe (touch-action: pan-y preserves vertical scroll)
  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button, a")) return;

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    pointerDownRef.current = true;
    pointerIdRef.current = e.pointerId;
    dragLockedRef.current = "none";
    dragStartXRef.current = e.clientX;
    dragStartYRef.current = e.clientY;
    dragStartVirtualRef.current = virtualIndexRef.current;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    velocityRef.current = 0;
    didDragRef.current = false;
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current || pointerIdRef.current !== e.pointerId) return;

    const dx = e.clientX - dragStartXRef.current;
    const dy = e.clientY - dragStartYRef.current;

    if (dragLockedRef.current === "none") {
      if (Math.abs(dx) < DRAG_THRESHOLD_PX && Math.abs(dy) < DRAG_THRESHOLD_PX) {
        return;
      }
      if (Math.abs(dy) > Math.abs(dx)) {
        dragLockedRef.current = "vertical";
        pointerDownRef.current = false;
        return;
      }
      dragLockedRef.current = "horizontal";
      didDragRef.current = true;
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture is unsupported
      }
    }

    if (dragLockedRef.current !== "horizontal") return;

    const stageW = stageRef.current?.clientWidth || 720;
    const dragStepPx = Math.max(220, Math.min(440, stageW * 0.45));

    const now = performance.now();
    const dt = Math.max(8, now - lastPointerTimeRef.current);
    velocityRef.current = (e.clientX - lastPointerXRef.current) / dt; // px/ms
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;

    const nextVirtual = dragStartVirtualRef.current - dx / dragStepPx;
    virtualIndexRef.current = nextVirtual;
    applyCylinderTransforms(nextVirtual);
  };

  const finishStageDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current && dragLockedRef.current !== "horizontal") return;

    const wasHorizontal = dragLockedRef.current === "horizontal";
    pointerDownRef.current = false;
    dragLockedRef.current = "none";

    if (pointerIdRef.current !== null) {
      try {
        if (e.currentTarget.hasPointerCapture(pointerIdRef.current)) {
          e.currentTarget.releasePointerCapture(pointerIdRef.current);
        }
      } catch {
        // Ignore
      }
      pointerIdRef.current = null;
    }

    if (!wasHorizontal) return;

    setIsDragging(false);

    // Apply subtle inertial throw when reduced motion is off
    const inertiaShift = prefersReducedMotion
      ? 0
      : Math.max(-0.65, Math.min(0.65, -velocityRef.current * 0.28));
    const snapped = Math.round(virtualIndexRef.current + inertiaShift);
    const nextMod = mod(snapped, count);

    targetIndexRef.current = snapped;
    if (nextMod !== activeIndex) {
      playTick();
      setActiveIndex(nextMod);
    }
    startSettleLoop();

    // Reset click-suppression guard on next frame
    window.requestAnimationFrame(() => {
      didDragRef.current = false;
    });
  };

  const handleDeckKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (selectedProject) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="practice"
      aria-labelledby="practice-heading"
      className="relative overflow-x-clip border-b border-[#1E293B] bg-[#0B0F19]"
    >
      <div className="mx-auto max-w-[1480px] px-5 py-9 sm:px-8 sm:py-11 lg:px-12 lg:py-12">
        {/* Chapter Folio */}
        <div data-reveal-item>
          <SectionFolio
            chapter="006"
            label="Practice · Selected Work"
            metaRight={`Project Archive · 01 — ${totalCount}`}
          />
        </div>

        {/* Editorial Header */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:mt-6 lg:grid-cols-12 lg:items-end lg:gap-10">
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
              className="mt-3 flex flex-col gap-1 will-change-transform"
            >
              <span className="block overflow-hidden">
                <span
                  data-headline-line
                  className="font-display block text-[clamp(3rem,7.2vw,5.6rem)] leading-[0.90] font-black tracking-[-0.02em] text-[#F3DEC4]"
                >
                  THE WORK
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  data-headline-line="1"
                  className="flex flex-wrap items-baseline gap-x-4"
                >
                  <span className="font-editorial text-[clamp(2.5rem,5.8vw,4.6rem)] leading-[0.88] font-light tracking-[-0.02em] italic text-[#8BB8FF]">
                    in
                  </span>
                  <span className="font-display text-[clamp(3rem,7.2vw,5.6rem)] leading-[0.90] font-black tracking-[-0.02em] text-[#F3DEC4]">
                    MOTION<span className="text-[#3B82F6]">.</span>
                  </span>
                </span>
              </span>
            </h2>
          </div>

          <div
            data-reveal-item
            className="flex flex-col justify-between gap-3 border-l border-[#1E293B] pl-5 lg:col-span-5"
          >
            <p className="text-[14.5px] leading-[1.65] text-[#B8B2A6]">
              Commercial stewardship, B2B pipeline engineering, freelance
              product delivery, and institutional knowledge governance.{" "}
              <span className="font-editorial text-[18px] italic text-[#8BB8FF]">
                Drag, swipe, or click any dossier to orbit the archive and
                inspect deliverables.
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

        {/* Interactive Cylindrical Carousel Wrapper (Keyboard Arrow Support) */}
        <div onKeyDown={handleDeckKeyDown}>
          {/* Direct Index Selector Pills */}
          <div
            data-reveal-item
            role="tablist"
            aria-label="Select practice dossier"
            className="no-scrollbar -mx-5 mt-5 flex flex-nowrap items-center gap-2 overflow-x-auto border-y border-[#1E293B] px-5 py-2.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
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
                  onClick={() => goToCard(idx)}
                  className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 border px-3.5 py-2 text-[10.5px] font-semibold tracking-[0.15em] whitespace-nowrap uppercase transition-all duration-200 ${
                    isActive
                      ? "border-[#3B82F6] bg-[#3B82F6]/15 text-[#EDE3D2] shadow-[0_0_16px_rgba(59,130,246,0.22)]"
                      : "border-[#1E293B] bg-[#111827] text-[#B8B2A6] hover:border-[#3B82F6]/45 hover:text-[#EDE3D2]"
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

          {/* Curved 3D Cylindrical Carousel Stage (overflow-x: clip only, zero scroll hijack) */}
          <div
            data-reveal-item
            data-reveal-delay="2"
            className="relative -mx-5 mt-5 overflow-x-clip py-2 sm:mx-0 sm:mt-6 sm:py-3"
          >
            {/* Giant Low-Contrast Background Watermark Typography (Passive Scroll Parallax) */}
            <div
              ref={watermarkRef}
              aria-hidden="true"
              className="font-display pointer-events-none absolute inset-x-0 top-1/2 z-0 text-center text-[clamp(4.8rem,18vw,16.5rem)] leading-none font-black tracking-[-0.03em] whitespace-nowrap text-[#EDE3D2]/[0.065] select-none sm:text-[#EDE3D2]/[0.035]"
              style={{ transform: "translate3d(0px, -50%, 0px)" }}
            >
              PRACTICE{" "}
              <span className="text-[#3B82F6]/[0.11] sm:text-[#3B82F6]/[0.07]">
                •
              </span>{" "}
              ARCHIVE
            </div>

            {/* 3D Perspective Viewport + Unified Pointer Drag / Touch Swipe */}
            <div
              ref={stageRef}
              role="region"
              aria-roledescription="carousel"
              aria-label="Practice project dossiers"
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={finishStageDrag}
              onPointerCancel={finishStageDrag}
              style={{ perspective: "1350px", WebkitPerspective: "1350px" }}
              className={`relative mx-auto h-[518px] w-full max-w-[1160px] touch-pan-y select-none sm:h-[378px] lg:h-[360px] ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
            >
              {/* Passive Scroll-Linked 3D Orbit Layer */}
              <div
                ref={orbitRef}
                className="relative h-full w-full"
                style={{
                  transformStyle: "preserve-3d",
                  WebkitTransformStyle: "preserve-3d",
                }}
              >
                {projects.map((project, idx) => {
                  const isFront = idx === activeIndex;

                  return (
                    <article
                      key={project.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      data-carousel-card={project.index}
                      onPointerMove={isFront ? handleSpotlightMove : undefined}
                      onClick={() => {
                        if (didDragRef.current) {
                          didDragRef.current = false;
                          return;
                        }
                        if (isFront) {
                          openProjectModal(project);
                        } else {
                          goToCard(idx);
                        }
                      }}
                      style={{
                        position: "absolute",
                        top: 0,
                        left: "50%",
                        transformOrigin: "center center",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                      className={`spotlight-surface group !absolute h-[510px] w-[72vw] max-w-[280px] cursor-pointer overflow-hidden border bg-[#0E1525] transition-[border-color,box-shadow] duration-300 sm:h-[370px] sm:w-full sm:max-w-[760px] lg:h-[350px] ${
                        isFront
                          ? "border-[#3B82F6]/55 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.9),0_0_28px_-12px_rgba(59,130,246,0.38)] hover:border-[#3B82F6]"
                          : "border-[#1E293B] bg-[#111A2E]/90 hover:border-[#3B82F6]/45"
                      }`}
                    >
                    <div className="flex h-full w-full flex-col">
                      {/* Top Editorial Calendar Spine Strip */}
                      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#1E293B] bg-[#0B0F19] px-3 py-2 sm:px-6 sm:py-2.5">
                        <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-3">
                          <span className="shrink-0 font-mono text-[11px] font-bold tracking-[0.14em] text-[#3B82F6] sm:text-xs">
                            {project.index}
                          </span>
                          <span className="block min-w-0 truncate text-[9.5px] font-semibold tracking-[0.12em] whitespace-nowrap text-[#B8B2A6] uppercase sm:text-[11px] sm:tracking-[0.14em]">
                            MAINUL <span className="mx-1 text-[#334155]">/</span>{" "}
                            {project.category}
                          </span>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] font-semibold tracking-[0.12em] whitespace-nowrap text-[#8E887E] sm:text-[11px] sm:tracking-[0.14em]">
                          {project.index} — {totalCount}
                        </span>
                      </div>

                      <div className="relative z-10 flex h-[calc(100%-36px)] flex-col sm:grid sm:h-[calc(100%-39px)] sm:grid-cols-12">
                        {/* Visual preview frame (Compact banner on mobile, full column on sm+) */}
                        <div className="relative flex h-[138px] shrink-0 flex-col justify-between overflow-hidden border-b border-[#1E293B] bg-[#0B0F19] p-2 sm:col-span-5 sm:h-auto sm:border-r sm:border-b-0 sm:p-4">
                          <div className="relative h-full w-full overflow-hidden border border-[#1E293B] bg-[#0B0F19] sm:aspect-[16/10] sm:h-auto">
                            <PracticeDiagram
                              variant={project.diagramKey}
                              isActive={isFront}
                            />
                            <div className="absolute top-2 left-2 inline-flex items-center gap-1.5 border border-[#1E293B] bg-[#0B0F19]/90 px-2 py-0.5 text-[8.5px] font-semibold tracking-[0.15em] text-[#EDE3D2] uppercase backdrop-blur-sm sm:top-2.5 sm:left-2.5 sm:text-[9px]">
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]"
                              />
                              <span>{project.status}</span>
                            </div>
                          </div>
                          <div className="mt-3 hidden flex-wrap items-center justify-between gap-2 text-[10px] font-medium tracking-[0.14em] text-[#8E887E] uppercase sm:flex">
                            <span>{project.organization}</span>
                            <span>{project.timeline}</span>
                          </div>
                        </div>

                        {/* Dossier summary */}
                        <div className="flex min-h-0 flex-1 flex-col justify-between p-3 sm:col-span-7 sm:p-6">
                          <div className="min-h-0">
                            <span className="inline-block border border-[#3B82F6]/40 bg-[#3B82F6]/10 px-2 py-0.5 text-[9px] font-semibold tracking-[0.14em] text-[#8BB8FF] uppercase sm:px-2.5 sm:text-[10px] sm:tracking-[0.15em]">
                              {project.role}
                            </span>
                            <h3 className="font-display mt-2 text-[clamp(1.38rem,3vw,2.6rem)] leading-[0.94] font-black tracking-[-0.01em] text-[#F3DEC4] sm:mt-3">
                              {project.title}
                            </h3>
                            <p className="mt-1.5 line-clamp-3 text-[12.5px] leading-[1.52] text-[#B8B2A6] sm:mt-2.5 sm:line-clamp-none sm:text-[14px] sm:leading-[1.6]">
                              {project.impactHook}
                            </p>
                            <div className="mt-2.5 flex flex-wrap gap-1 sm:mt-3.5 sm:gap-1.5">
                              {project.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="border border-[#1E293B] bg-[#0B0F19] px-1.5 py-0.5 text-[8.5px] font-semibold tracking-[0.1em] text-[#D6CFC2] uppercase sm:px-2 sm:py-1 sm:text-[9.5px] sm:tracking-[0.12em]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between gap-3 border-t border-[#1E293B] pt-2.5 sm:mt-4 sm:pt-3.5">
                            <span className="font-editorial hidden text-[15px] italic text-[#B8B2A6] lg:inline">
                              {isFront
                                ? "Open the full dossier"
                                : "Bring into focus"}
                            </span>
                            <button
                              id={`inspect-dossier-${project.id}`}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                goToCard(idx, false);
                                openProjectModal(project);
                              }}
                              className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 border border-[#3B82F6]/60 bg-[#3B82F6]/15 px-3 py-2 text-[10px] font-bold tracking-[0.15em] whitespace-nowrap text-[#EDE3D2] uppercase transition-all duration-200 hover:border-[#60A5FA] hover:bg-[#3B82F6] hover:text-white sm:w-auto sm:px-4 sm:text-[10.5px] sm:tracking-[0.16em]"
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
          </div>

          {/* Single-Row Deck Transport Bar + 2px Active Position Rail */}
          <div
            data-reveal-item
            data-reveal-delay="3"
            className="relative z-50 mx-auto mt-4 max-w-[1100px] overflow-hidden border border-[#1E293B] bg-[#111827]/95 sm:mt-5"
          >
            {/* 2px Static Electric Cobalt Index Progress Rail */}
            <div aria-hidden="true" className="h-[2px] w-full bg-[#1E293B]/60">
              <div
                className="h-full bg-[#3B82F6] transition-[width] duration-300 ease-out"
                style={{ width: `${((activeIndex + 1) / count) * 100}%` }}
              />
            </div>

            <div className="flex flex-nowrap items-center justify-between gap-2 px-3 py-3 sm:px-7 sm:py-4">
              <button
                id="practice-prev-btn"
                type="button"
                onClick={handlePrev}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 border border-[#1E293B] bg-[#0B0F19] px-3 py-2 text-[10px] font-bold tracking-[0.14em] text-[#EDE3D2] uppercase transition-colors hover:border-[#3B82F6] hover:text-[#8BB8FF] sm:gap-2 sm:px-4 sm:text-[10.5px]"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#3B82F6]" />
                <span>Prev</span>
              </button>

              <div className="flex flex-col items-center sm:flex-row sm:gap-4">
                <span className="font-mono text-[11px] font-bold tracking-[0.16em] whitespace-nowrap text-[#8BB8FF] sm:text-xs">
                  {projects[activeIndex].index} / {totalCount}
                </span>
                <div className="flex items-center">
                  {projects.map((project, idx) => (
                    <button
                      key={project.id}
                      type="button"
                      aria-label={`Focus dossier ${project.index}: ${project.title}`}
                      onClick={() => goToCard(idx)}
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
                id="practice-next-btn"
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 border border-[#1E293B] bg-[#0B0F19] px-3 py-2 text-[10px] font-bold tracking-[0.14em] text-[#EDE3D2] uppercase transition-colors hover:border-[#3B82F6] hover:text-[#8BB8FF] sm:gap-2 sm:px-4 sm:text-[10.5px]"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#3B82F6]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SPLIT-SCREEN PROJECT DOSSIER MODAL (Portaled to document.body) */}
      {selectedProject &&
        typeof document !== "undefined" &&
        createPortal(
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
              <div className="flex min-w-0 items-center gap-3">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#3B82F6] ring-4 ring-[#3B82F6]/20" />
                <span className="folio-label truncate text-[#EDE3D2]">
                  Project Dossier{" "}
                  <span className="mx-1.5 text-[#334155]">/</span>{" "}
                  <span className="text-[#8BB8FF]">
                    {selectedProject.index} — {totalCount}
                  </span>
                </span>
              </div>

              <button
                id="close-dossier-modal"
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project dossier"
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 border border-[#1E293B] bg-[#111827] px-3.5 py-2 text-[10px] font-bold tracking-[0.18em] text-[#EDE3D2] uppercase transition-colors hover:border-[#3B82F6] hover:text-[#8BB8FF]"
              >
                <X className="h-3.5 w-3.5" />
                <span>Close</span>
              </button>
            </div>

            {/* Split-Screen Dossier Body */}
            <div
              data-lenis-prevent
              className="ios-touch-scroll grid flex-1 grid-cols-1 overflow-y-auto overscroll-contain lg:grid-cols-12"
            >
              {/* LEFT PANE */}
              <div className="flex flex-col justify-between border-b border-[#1E293B] bg-[#0B0F19]/60 p-5 sm:p-7 lg:col-span-5 lg:border-r lg:border-b-0">
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#1E293B] bg-[#0B0F19]">
                    <PracticeDiagram variant={selectedProject.diagramKey} />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 border border-[#1E293B] bg-[#0B0F19]/90 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.16em] text-[#EDE3D2] uppercase">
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
                      <dt className="font-semibold tracking-[0.16em] text-[#8E887E] uppercase">
                        Role
                      </dt>
                      <dd className="text-right font-semibold text-[#EDE3D2]">
                        {selectedProject.role}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="font-semibold tracking-[0.16em] text-[#8E887E] uppercase">
                        Organization
                      </dt>
                      <dd className="text-right font-medium text-[#D6CFC2]">
                        {selectedProject.organization}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="inline-flex items-center gap-1.5 font-semibold tracking-[0.16em] text-[#8E887E] uppercase">
                        <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" />
                        <span>Timeline</span>
                      </dt>
                      <dd className="text-right font-mono text-[#8BB8FF]">
                        {selectedProject.timeline}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                      <dt className="inline-flex items-center gap-1.5 font-semibold tracking-[0.16em] text-[#8E887E] uppercase">
                        <Layers className="h-3.5 w-3.5 text-[#3B82F6]" />
                        <span>Category</span>
                      </dt>
                      <dd className="text-right font-medium text-[#D6CFC2]">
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
                      className="group flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#3B82F6] px-5 py-3.5 text-[11px] font-bold tracking-[0.18em] text-[#F8FAFC] uppercase shadow-[0_12px_28px_-10px_rgba(59,130,246,0.65)] transition-colors hover:bg-[#60A5FA]"
                    >
                      <span>Visit Live Project</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Magnetic>
                  <p className="mt-2 text-center text-[10.5px] text-[#8E887E]">
                    {selectedProject.liveLabel}
                  </p>
                </div>
              </div>

              {/* RIGHT PANE */}
              <div className="flex flex-col gap-7 p-6 sm:p-8 lg:col-span-7">
                <div>
                  <span className="font-editorial text-xl italic text-[#8BB8FF]">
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
                  <p className="mt-3 text-[14.5px] leading-[1.75] text-[#D6CFC2]">
                    {selectedProject.description}
                  </p>
                </div>

                {/* 02 / Strategic Challenge & Solution */}
                <div className="grid grid-cols-1 gap-4 border-t border-[#1E293B] pt-5 sm:grid-cols-2">
                  <div className="border border-[#1E293B] bg-[#0B0F19]/75 p-4">
                    <span className="text-[10px] font-bold tracking-[0.18em] text-[#8E887E] uppercase">
                      Strategic Challenge
                    </span>
                    <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#B8B2A6]">
                      {selectedProject.challenge}
                    </p>
                  </div>

                  <div className="border border-[#3B82F6]/30 bg-[#111827] p-4">
                    <span className="text-[10px] font-bold tracking-[0.18em] text-[#8BB8FF] uppercase">
                      Strategic Solution
                    </span>
                    <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#D6CFC2]">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                {/* 03 / Key Deliverables */}
                <div className="border-t border-[#1E293B] pt-5">
                  <span className="folio-label text-[#3B82F6]">
                    02 / Key Deliverables
                  </span>
                  <ol className="mt-3 divide-y divide-[#1E293B]/80 border-b border-[#1E293B]/80">
                    {selectedProject.deliverables.map((item) => (
                      <li
                        key={item.index}
                        className="flex items-start gap-3.5 py-3 text-[13.5px] leading-[1.65] text-[#D6CFC2]"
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
                  <span className="folio-label text-[#8E887E]">
                    03 / Stack &amp; Capabilities
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#1E293B] bg-[#0B0F19] px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#EDE3D2] uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>,
          document.body
        )}
    </section>
  );
}
