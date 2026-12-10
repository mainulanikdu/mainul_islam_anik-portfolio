"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Check, Copy, Download, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { gsap, registerGsapPlugins, ScrollTrigger, useGSAP } from "@/lib/gsap";

const DESKTOP_QUICK_LINKS = [
  { id: "practice", label: "Selected Work", href: "#practice" },
  { id: "about", label: "Profile", href: "#about" },
] as const;

export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const [activeId, setActiveId] = useState<string>("overview");
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      registerGsapPlugins();

      if (progressRef.current) {
        gsap.set(progressRef.current, { scaleX: 0, transformOrigin: "left" });
        ScrollTrigger.create({
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.15,
          onUpdate: (self) => {
            if (progressRef.current) {
              gsap.set(progressRef.current, { scaleX: self.progress });
            }
          },
        });
      }

      const sectionTriggers = portfolioData.navigation
        .map((item) => {
          const sectionEl = document.getElementById(item.id);
          if (!sectionEl) return null;
          return ScrollTrigger.create({
            trigger: sectionEl,
            start: "top 40%",
            end: "bottom 40%",
            onEnter: () => setActiveId(item.id),
            onEnterBack: () => setActiveId(item.id),
          });
        })
        .filter(Boolean);

      return () => {
        sectionTriggers.forEach((st) => st?.kill());
      };
    },
    { scope: headerRef }
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollTo(href, -64);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failure gracefully
    }
  };

  return (
    <header
      ref={headerRef}
      id="site-header"
      className="sticky top-0 z-50 w-full border-b border-[#1E293B] bg-[#0B0F19]/88 backdrop-blur-md"
    >
      <div className="mx-auto grid h-[64px] max-w-[1480px] grid-cols-[1fr_auto] items-center gap-4 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:px-12">
        {/* Left: Monogram + Name */}
        <a
          href="#overview"
          onClick={(e) => handleNavClick(e, "#overview")}
          className="group flex shrink-0 items-center gap-3 justify-self-start whitespace-nowrap focus-visible:outline-none"
          aria-label="Mainul Islam Anik — Back to top"
        >
          <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center border border-[#1E293B] bg-[#111827] text-[17px] font-black tracking-tight text-[#F8FAFC] transition-colors duration-200 group-hover:border-[#3B82F6] group-hover:bg-[#3B82F6] group-hover:text-white">
            {portfolioData.identity.monogram}
          </span>
          <span className="text-[11px] font-bold tracking-[0.2em] text-[#F8FAFC] uppercase sm:text-[12px]">
            {portfolioData.identity.brandName}
          </span>
        </a>

        {/* Center: Editorial Portfolio Folio */}
        <div className="hidden items-center justify-center gap-3 whitespace-nowrap lg:flex">
          <span className="text-[10px] font-semibold tracking-[0.24em] text-[#94A3B8] uppercase">
            Personal Portfolio
          </span>
          <span
            aria-hidden="true"
            className="text-[11px] leading-none text-[#3B82F6]"
          >
            ✦
          </span>
          <span className="text-[10px] font-semibold tracking-[0.24em] text-[#94A3B8] uppercase">
            {portfolioData.identity.established}
          </span>
        </div>

        {/* Right: Navigation Links + Let's Connect CTA */}
        <div className="hidden shrink-0 items-center gap-6 justify-self-end lg:flex">
          <nav
            aria-label="Primary sections"
            className="flex items-center gap-6"
          >
            {DESKTOP_QUICK_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  data-active={isActive}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`editorial-link inline-flex shrink-0 items-center gap-1 py-1 text-[10.5px] font-semibold tracking-[0.18em] whitespace-nowrap uppercase transition-colors ${
                    isActive
                      ? "text-[#60A5FA]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight
                    className="h-3 w-3 text-[#3B82F6]"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          <a
            id="nav-connect-btn"
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="group inline-flex h-9 shrink-0 items-center gap-2 border border-[#1E293B] bg-[#111827] px-4 text-[10.5px] font-bold tracking-[0.18em] whitespace-nowrap text-[#F8FAFC] uppercase transition-all duration-200 hover:border-[#3B82F6] hover:bg-[#3B82F6] hover:text-white"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 shrink-0 text-[#60A5FA] transition-colors group-hover:text-white"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            id="desktop-menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-9 shrink-0 items-center gap-2 border border-[#1E293B] bg-[#111827] px-3.5 text-[10.5px] font-semibold tracking-[0.18em] text-[#F8FAFC] uppercase transition-colors hover:border-[#3B82F6]/60"
          >
            <span>Menu</span>
            <span aria-hidden="true" className="flex h-3 w-4 flex-col justify-between">
              <span className="h-[1.5px] w-full bg-[#EAE2D3]" />
              <span className="h-[1.5px] w-full bg-[#EAE2D3]" />
            </span>
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          id="mobile-menu-toggle"
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          className="inline-flex h-9 items-center gap-2.5 justify-self-end border border-[#1E293B] bg-[#111827] px-3.5 text-[10.5px] font-semibold tracking-[0.18em] text-[#F8FAFC] uppercase transition-colors hover:border-[#3B82F6]/60 lg:hidden"
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <span
            aria-hidden="true"
            className="relative flex h-3 w-4 flex-col justify-between"
          >
            <span
              className={`h-[1.5px] w-full bg-[#F8FAFC] transition-transform duration-200 ${
                menuOpen ? "translate-y-[5.25px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-full bg-[#F8FAFC] transition-transform duration-200 ${
                menuOpen ? "-translate-y-[5.25px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* GSAP Scroll Progress Rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full w-full bg-[#3B82F6] will-change-transform"
        />
      </div>

      {menuOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[100] flex justify-end"
          >
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 hidden bg-[#050812]/70 backdrop-blur-sm sm:block"
            />
            <div className="relative flex h-full w-full flex-col overflow-y-auto bg-[#0B0F19] sm:max-w-[460px] sm:border-l sm:border-[#1E293B]">
              <div className="flex h-[64px] shrink-0 items-center justify-between border-b border-[#1E293B] px-5 sm:px-8">
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#94A3B8] uppercase">
                  Personal Portfolio <span className="text-[#60A5FA]">✦ {portfolioData.identity.established}</span>
                </span>
                <button
                  type="button"
                  id="menu-close"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-9 items-center gap-2 border border-[#1E293B] bg-[#111827] px-3 text-[10.5px] font-semibold tracking-[0.18em] text-[#F8FAFC] uppercase hover:border-[#3B82F6]/60"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Site sections" className="flex-1 px-5 py-4 sm:px-8">
                {portfolioData.navigation.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className="group flex items-baseline justify-between border-b border-[#1E293B] py-3.5"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="text-[11px] font-medium tracking-[0.12em] text-[#64748B]">
                          {item.chapter}
                        </span>
                        <span
                          className={`font-display text-[2.4rem] leading-none font-black tracking-[-0.01em] uppercase transition-colors group-hover:text-[#60A5FA] ${
                            isActive ? "text-[#60A5FA]" : "text-[#EAE2D3]"
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                    </a>
                  );
                })}
              </nav>

              <div className="grid grid-cols-1 gap-2.5 px-5 pb-6 sm:px-8">
                <a
                  href={portfolioData.identity.resumeUrl}
                  download={portfolioData.identity.resumeFilename}
                  className="flex min-h-[44px] items-center justify-center gap-2 border border-[#1E293B] bg-[#111827] px-4 text-[11px] font-semibold tracking-[0.14em] text-[#F8FAFC] uppercase"
                >
                  <Download className="h-3.5 w-3.5 text-[#60A5FA]" />
                  <span>Download Resume PDF</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex min-h-[44px] items-center justify-center gap-2 bg-[#3B82F6] px-4 text-[11px] font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#60A5FA]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}
