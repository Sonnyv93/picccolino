"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Site-wide Lenis smooth scrolling, driven by the GSAP ticker so
 * ScrollTrigger and Lenis stay perfectly in sync (one rAF loop, 60fps).
 * Disabled entirely for users who prefer reduced motion.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Arriving from another page with a #section link: the browser jumps before
    // the pinned gallery has added its height, so it lands short. Jump again
    // as soon as that height exists, and once more when the fonts settle, but
    // never after the visitor has started moving the page themselves.
    let touched = false;
    const onTouch = () => (touched = true);
    const inputs = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    inputs.forEach((e) => window.addEventListener(e, onTouch, { once: true, passive: true }));
    const toHash = () => {
      const nav = performance.getEntriesByType("navigation")[0] as
        | PerformanceNavigationTiming
        | undefined;
      const el = document.getElementById(window.location.hash.slice(1));
      if (!el || touched || nav?.type !== "navigate") return;
      ScrollTrigger.refresh();
      lenis.resize();
      lenis.scrollTo(el, { immediate: true, force: true });
    };
    const frame = requestAnimationFrame(toHash);
    let alive = true;
    document.fonts.ready.then(() => alive && toHash());

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      inputs.forEach((e) => window.removeEventListener(e, onTouch));
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
