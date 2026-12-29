"use client";

import { useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DEPTHS, placement } from "@/src/lib/depth";
import styles from "./Title.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// How far each letter starts from the line, in em. Alternating directions, so
// neighbours always pass each other. Repeats for longer words.
const OFFSETS = [-0.25, 0.3, -0.1, 0.15, -0.15];
const PHONE_SPREAD = 0.7; // letters move less on phones

/**
 * A chapter title in the album's spaced capitals. The letters hang at
 * different depths, line up as the title comes into view, hold while you read
 * it, then drift apart again as it leaves. On phones they line up once.
 *
 *  - word:   the title, written normally ("Music"); the CSS capitalises it
 *  - level:  heading level, 1 when the chapter is its own page
 *  - x, y, width, mobile: same units as Photo and Copy
 */
export default function Title({
  word,
  level = 2,
  x = 5,
  y = 7,
  width = 90,
  mobile = { y: 0, width: 90 },
}) {
  const anchorRef = useRef(null);
  const Heading = `h${level}`;
  const inkId = `ink-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  useGSAP(
    () => {
      gsap.matchMedia().add(
        {
          still: "(prefers-reduced-motion: reduce)",
          phone: "(max-width: 760px)",
          desktop: "(min-width: 761px)",
        },
        ({ conditions }) => {
          if (conditions.still) return; // already lined up

          const letters = gsap.utils.toArray("[data-letter]");

          // Phones: line up once, on a timer. Touch scrolling runs ahead of JS,
          // so letters tied to the scroll would always wobble behind it.
          if (conditions.phone) {
            gsap.fromTo(
              letters,
              {
                y: (i) => `${OFFSETS[i % OFFSETS.length] * PHONE_SPREAD}em`,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 1.3,
                ease: "power3.out",
                stagger: 0.07,
                scrollTrigger: {
                  trigger: anchorRef.current,
                  start: "top 85%",
                  once: true,
                },
              },
            );
            return;
          }

          // Desktop: progress runs 0 to 1 as the title crosses the screen
          const settle = 0.36;
          const leave = 0.8;

          const drift = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: anchorRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });

          letters.forEach((letter, i) => {
            const offset = OFFSETS[i % OFFSETS.length];
            drift
              .fromTo(
                letter,
                { y: `${offset}em` },
                { y: 0, duration: settle, ease: "power1.out" },
                0,
              )
              .to(
                letter,
                {
                  y: `${-0.35 * offset}em`,
                  duration: 1 - leave,
                  ease: "power1.in",
                },
                leave,
              );
          });
        },
      );
    },
    { scope: anchorRef },
  );

  return (
    <div
      ref={anchorRef}
      className={styles.anchor}
      style={{
        ...placement({ x, y, width, mobile }),
        "--ink": `url(#${inkId})`,
        zIndex: DEPTHS.middle.z,
      }}
    >
      {/* The slightly bitten, mottled ink of the logo */}
      <svg className={styles.defs} aria-hidden="true">
        <filter id={inkId} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.35"
            numOctaves="2"
            seed="8"
            result="grain"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="grain"
            scale="1.6"
            xChannelSelector="R"
            yChannelSelector="G"
            result="rough"
          />
          <feColorMatrix
            in="grain"
            type="matrix"
            values="0 0 0 0 0.09  0 0 0 0 0.2  0 0 0 0 0.36  1.6 0 0 0 -0.62"
            result="mottle"
          />
          <feComposite in="mottle" in2="rough" operator="in" result="ink" />
          <feMerge>
            <feMergeNode in="rough" />
            <feMergeNode in="ink" />
          </feMerge>
        </filter>
      </svg>

      <Heading className={styles.title} aria-label={word}>
        {[...word].map((letter, i) => (
          <span key={i} data-letter aria-hidden="true">
            {letter}
          </span>
        ))}
      </Heading>
    </div>
  );
}
