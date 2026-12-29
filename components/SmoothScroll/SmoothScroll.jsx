"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Routes that should use native scrolling (e.g. horizontal scrollers).
const DISABLED_ROUTES = [];

export default function SmoothScroll({ children }) {
  const pathname = usePathname();
  const lenisRef = useRef(null);

  const disabled = DISABLED_ROUTES.includes(pathname);

  // Create / destroy Lenis based on route
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (disabled || prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 2.0,
      easing: (t) => 1 - Math.pow(1 - t, 3), // easeOutCubic
      wheelMultiplier: 0.8,
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;

    // Drive Lenis from GSAP's ticker so ScrollTrigger stays in sync.
    // Don't also set `autoRaf`: every manual raf() call would start another
    // loop, and they pile up for as long as you keep scrolling.
    lenis.on("scroll", ScrollTrigger.update);

    const update = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
      lenisRef.current = null;
      delete window.__lenis;
    };
  }, [disabled]);

  // Scroll to top on route change
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return children;
}
