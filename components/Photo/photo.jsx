"use client";

import { useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./photo.module.css";
import { DEPTHS, addParallax, placement } from "@/src/lib/depth";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SPLATS = ["/splotch-one.png", "/splotch-two.png", "/splotch-three.png"];

// A 4 × 4 grid of blots, in % of the photo. GSAP nudges and rotates each
// one randomly on load, so every photo gets its own pattern.
const BLOTS = Array.from({ length: 16 }, (_, i) => ({
  href: SPLATS[i % SPLATS.length],
  x: (i % 4) * 25 - 2.5,
  y: Math.floor(i / 4) * 25 - 2.5,
}));

export default function Photo({
  image,
  alt = "",
  ratio = 3 / 2,
  depth = "middle",
  x = 0,
  y = 0,
  width = 40,
  rotate = 0,
  reveal = "scroll",
  mobile,
}) {
  const anchorRef = useRef(null);
  const parallaxRef = useRef(null);
  const { z } = DEPTHS[depth];

  // SVG ids are global, so give each photo its own
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  useGSAP(
    () => {
      const blots = gsap.utils.toArray("[data-blot]");

      // Start every blot as a small, invisible seed, scattered a little
      gsap.set(blots, {
        x: () => gsap.utils.random(-40, 40),
        y: () => gsap.utils.random(-40, 40),
        rotation: () => gsap.utils.random(0, 360),
        scale: 0.3,
        opacity: 0,
        transformOrigin: "50% 50%",
      });

      // 1. Develop: on load for the first screen, otherwise tied to scroll
      const develop =
        reveal === "load"
          ? gsap.timeline({ delay: 0.2 })
          : gsap.timeline({
              scrollTrigger: {
                trigger: anchorRef.current,
                start: "top 90%",
                end: "center 60%",
                scrub: 1,
              },
            });

      // The portrait develops from the middle out, so the face comes first
      const order =
        reveal === "load" ? { from: "center", grid: [4, 4] } : { from: "random" };

      develop
        .to(blots, {
          scale: () => gsap.utils.random(2.6, 3.4),
          duration: () => gsap.utils.random(2.2, 3.2),
          ease: "sine.inOut",
          stagger: { each: 0.12, ...order },
        })
        .to(
          blots,
          {
            opacity: 1,
            duration: () => gsap.utils.random(1.4, 2),
            ease: "power1.in",
            stagger: { each: 0.2, ...order },
          },
          0,
        );

      // 2. Parallax: drift through the photo's layout position
      addParallax(parallaxRef.current, anchorRef.current, depth);
    },
    { scope: anchorRef },
  );

  return (
    <div
      ref={anchorRef}
      className={styles.anchor}
      data-depth={depth}
      style={{
        ...placement({ x, y, width, mobile }),
        "--rot": `${rotate}deg`,
        "--ratio": ratio,
        zIndex: z,
      }}
    >
      <div ref={parallaxRef} className={styles.parallax}>
        <div className={styles.frame}>
          <svg className={styles.photo} role="img" aria-label={alt}>
            <defs>
              {/* Blurred, washed-out "undeveloped" look */}
              <filter
                id={`undeveloped-${id}`}
                x="0"
                y="0"
                width="100%"
                height="100%"
              >
                <feGaussianBlur stdDeviation="8" />
                <feColorMatrix type="saturate" values="0.1" />
                <feComponentTransfer>
                  <feFuncR type="linear" slope="0.81" intercept="0.27" />
                  <feFuncG type="linear" slope="0.81" intercept="0.27" />
                  <feFuncB type="linear" slope="0.81" intercept="0.27" />
                  <feFuncA type="table" tableValues="1 1" />
                </feComponentTransfer>
              </filter>

              {/* Soft blot edges */}
              <filter id={`feather-${id}`}>
                <feGaussianBlur stdDeviation="4" />
              </filter>

              <mask id={`develop-${id}`} style={{ maskType: "alpha" }}>
                <g filter={`url(#feather-${id})`}>
                  {BLOTS.map((b, i) => (
                    <image
                      key={i}
                      data-blot
                      href={b.href}
                      x={`${b.x}%`}
                      y={`${b.y}%`}
                      width="30%"
                      height="30%"
                    />
                  ))}
                </g>
              </mask>
            </defs>

            {/* Blurred copy underneath, sharp copy on top through the blots */}
            <image
              href={image}
              width="100%"
              height="100%"
              preserveAspectRatio="xMidYMid slice"
              filter={`url(#undeveloped-${id})`}
            />
            <image
              href={image}
              width="100%"
              height="100%"
              preserveAspectRatio="xMidYMid slice"
              mask={`url(#develop-${id})`}
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
