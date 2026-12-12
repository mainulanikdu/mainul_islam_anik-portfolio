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
    const clamp = gsap.utils.clamp(-5, 5);
    const targets = gsap.utils.toArray<HTMLElement>(
      "#main-content > section, footer#contact"
    );

    if (!targets.length) return;

    gsap.set(targets, { transformOrigin: "center center", force3D: true });
    const skewSetter = gsap.quickSetter(targets, "skewY", "deg");

    const trigger = ScrollTrigger.create({
      onUpdate: (self) => {
        const skew = clamp(self.getVelocity() / -140);
        if (Math.abs(skew) > Math.abs(proxy.skew)) {
          proxy.skew = skew;
          gsap.to(proxy, {
            skew: 0,
            duration: 0.8,
            ease: "power3.out",
            overwrite: true,
            onUpdate: () => skewSetter(proxy.skew),
          });
        }
      },
    });

    return () => {
      trigger.kill();
      gsap.set(targets, { clearProps: "skewY,transformOrigin" });
    };
  }, []);

  return null;
}
