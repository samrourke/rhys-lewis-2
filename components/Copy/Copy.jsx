"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DEPTHS, addParallax, placement } from "@/src/lib/depth";
import { whenHeroReady } from "@/src/lib/intro";
import styles from "./Copy.module.css";

gsap.registerPlugin(useGSAP);

/**
 * A block of text placed in the scrapbook scene like a Photo.
 * Same layout props: x (%), y (vh), width (vw), depth and mobile.
 *
 * Each direct child (a line) rises in as the block scrolls into view, or
 * with reveal="load", just after the hero print starts to develop.
 * Default depth is "middle", so close prints slide over the words
 * and far prints slide under them.
 *
 * Text styles (eyebrow, huge, big, link) live in Copy.module.css;
 * import that file where you write the copy.
 */
export default function Copy({
  x = 0,
  y = 0,
  width = 40,
  depth = "middle",
  align = "left",
  reveal = "scroll",
  mobile,
  children,
}) {
  const anchorRef = useRef(null);
  const parallaxRef = useRef(null);

  useGSAP(
    () => {
      // With reduced motion the CSS leaves everything visible and still
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const onLoad = reveal === "load";
      let active = true;

      // The CSS hides the lines from the first paint, so say where they end up
      const rise = gsap.fromTo(
        parallaxRef.current.children,
        { yPercent: 60, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          stagger: 0.12,
          ...(onLoad
            ? { delay: 0.8, paused: true }
            : { scrollTrigger: { trigger: anchorRef.current, start: "top 85%" } }),
        },
      );

      if (onLoad) whenHeroReady().then(() => active && rise.play());

      addParallax(parallaxRef.current, anchorRef.current, depth);

      return () => {
        active = false;
      };
    },
    { scope: anchorRef },
  );

  return (
    <div
      ref={anchorRef}
      className={styles.anchor}
      style={{
        ...placement({ x, y, width, mobile }),
        "--speed": DEPTHS[depth].speed,
        textAlign: align,
        zIndex: DEPTHS[depth].z,
      }}
    >
      <div ref={parallaxRef} className={styles.parallax}>
        {children}
      </div>
    </div>
  );
}
