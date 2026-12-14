"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { DEPTHS, addParallax, placement } from "@/src/lib/depth";
import styles from "./Copy.module.css";

gsap.registerPlugin(useGSAP);

/**
 * A block of text placed in the scrapbook scene like a Photo.
 * Same layout props: x (%), y (vh), width (vw), depth and mobile.
 *
 * Each direct child (a line) rises in as the block scrolls into view.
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
  mobile,
  children,
}) {
  const anchorRef = useRef(null);
  const parallaxRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(parallaxRef.current.children, {
        yPercent: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: anchorRef.current,
          start: "top 85%",
        },
      });

      addParallax(parallaxRef.current, anchorRef.current, depth);
    },
    { scope: anchorRef },
  );

  return (
    <div
      ref={anchorRef}
      className={styles.anchor}
      style={{
        ...placement({ x, y, width, mobile }),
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
