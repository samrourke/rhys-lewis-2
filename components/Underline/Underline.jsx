"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./Underline.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * A brush underline that wipes in from left to right as you scroll. Put it
 * straight after the words, inside a `position: relative` inline-block; it
 * sizes itself to them and takes their colour, hover included.
 */
export default function Underline() {
  const ref = useRef(null);

  useGSAP(() => {
    // Without this (reduced motion, no JS) the line is simply already drawn
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ref.current,
        { clipPath: "inset(0% 100% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 80%",
            end: "top 50%",
            scrub: false,
          },
        },
      );
    });
  });

  return <span ref={ref} className={styles.underline} aria-hidden="true" />;
}
