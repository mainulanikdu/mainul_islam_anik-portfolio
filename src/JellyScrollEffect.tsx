"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap, registerGsapPlugins } from "@/lib/gsap";

export function JellyScrollEffect() {
  useEffect(() => {
    const isDesktop =
      window.matchMedia("(pointer: fine)").matches && window.innerWidth >= 1024;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isDesktop || prefersReducedMotion) return;

    registerGsapPlugins();

    const proxy = { skew: 0 };
    const clamp = gsap.utils.clamp(-2.2, 2.2);
    const targets = gsap.utils.toArray<HTMLElement>("[data-reveal-item]");

    if (!targets.length) return;

    const skewSetter = gsap.quickSetter(targets, "skewY", "deg");

    const trigger = ScrollTrigger.create({
      onUpdate: (self) => {
        const skew = clamp(self.getVelocity() / -320);
        if (Math.abs(skew) > Math.abs(proxy.skew)) {
          proxy.skew = skew;
          gsap.to(proxy, {
            skew: 0,
            duration: 0.75,
            ease: "power3.out",
            overwrite: true,
            onUpdate: () => skewSetter(proxy.skew),
          });
        }
      },
    });

    return () => {
      trigger.kill();
      gsap.set(targets, { clearProps: "skewY" });
    };
  }, []);

  return null;
}
