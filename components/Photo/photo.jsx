"use client";

import { useEffect, useId, useRef, useState } from "react";
import { preload } from "react-dom";
import { getImageProps } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./photo.module.css";
import { DEPTHS, addParallax, placement } from "@/src/lib/depth";
import { loadImage, markHeroReady, whenHeroReady } from "@/src/lib/intro";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SPLATS = ["/splotch-one.png", "/splotch-two.png", "/splotch-three.png"];

// A 4 × 4 grid of blots, in % of the photo. GSAP nudges and rotates each
// one randomly on load, so every photo gets its own pattern.
const BLOTS = Array.from({ length: 16 }, (_, i) => ({
  href: SPLATS[i % SPLATS.length],
  x: (i % 4) * 25 - 2.5,
  y: Math.floor(i / 4) * 25 - 2.5,
}));

// SVG images can't use srcset, so ask Next for one compressed file, big enough
// for a sharp print on a large retina laptop (it serves twice this width).
function optimised(src, width, ratio) {
  const w = Math.min(Math.round(width * 17.28), 1024);
  const { props } = getImageProps({
    src,
    alt: "",
    width: w,
    height: Math.round(w / ratio),
    quality: 95, // keeps the film grain; allowed in next.config.js
  });
  return props.src;
}

// The blurred, washed-out print that phones fade from. A tiny ready-made file,
// so nothing is blurred live. A new photo needs one with the same name; without
// it the print simply fades in from blank paper. To make one:
//   magick NAME.jpg -resize 240x240 -blur 0x3 -modulate 100,10 \
//     +level 27%,100% -quality 60 undeveloped/NAME.webp
const undeveloped = (image) =>
  image.replace(/([^/]+)\.\w+$/, "undeveloped/$1.webp");

/**
 * A print that develops as you reach it.
 *  - Desktop: ink blots spread through a mask, tied to the scroll.
 *  - Phones: a short fade that plays once. Live masks and blurs are too slow to
 *    redraw while scrolling in Safari, so it's all plain CSS opacity.
 */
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
  const photoRef = useRef(null);
  const heroDone = useRef(false);
  const { z, speed } = DEPTHS[depth];

  // The blots are drawn on a canvas of fixed size (the print's size on a 1440px
  // screen) that the browser stretches to fit. GSAP's pixel values are in these
  // units, so they stay right at any window size and never need recalculating.
  const canvas = { width: width * 14.4, height: (width * 14.4) / ratio };

  const onLoad = reveal === "load";
  const src = optimised(image, width, ratio);
  const [ready, setReady] = useState(false);
  const [seen, setSeen] = useState(onLoad); // phones: has it come into view?

  // The hero starts downloading straight from the HTML
  if (onLoad) preload(src, { as: "image", fetchPriority: "high" });

  // Everything else waits until you're within a screen and a half of it
  useEffect(() => {
    let active = true;
    const load = () =>
      loadImage(src).then(() => {
        if (active) setReady(true);
        if (onLoad) markHeroReady();
      });

    if (onLoad) {
      load();
      return () => {
        active = false;
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        load();
      },
      { rootMargin: "150% 0px" },
    );
    observer.observe(anchorRef.current);

    return () => {
      active = false;
      observer.disconnect();
    };
  }, [src, onLoad]);

  // Phones: develop once the print is properly on screen, then stay developed
  useEffect(() => {
    if (onLoad) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setSeen(true);
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    observer.observe(anchorRef.current);
    return () => observer.disconnect();
  }, [onLoad]);

  // SVG ids are global, so give each photo its own
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  useGSAP(
    () => {
      // Desktop only. Phones and reduced motion are handled by the CSS.
      gsap
        .matchMedia()
        .add(
          "(min-width: 761px) and (prefers-reduced-motion: no-preference)",
          () => {
            const blots = gsap.utils.toArray("[data-blot]");
            const photo = photoRef.current;
            let active = true;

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
            const develop = onLoad
              ? gsap.timeline({ delay: 0.4, paused: true })
              : gsap.timeline({
                  scrollTrigger: {
                    trigger: anchorRef.current,
                    start: "top 70%",
                    end: "center 15%",
                    scrub: 1,
                  },
                });

            // The portrait develops from the middle out, so the face comes first
            const order = onLoad
              ? { from: "center", grid: [4, 4] }
              : { from: "random" };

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

            // Swap to a plain image when finished, and back if you scroll up again
            develop.eventCallback("onUpdate", () => {
              const done = develop.progress() === 1;
              photo.toggleAttribute("data-developed", done);
              if (onLoad && done) heroDone.current = true;
            });

            // The opening only plays once, even if you resize to phone and back
            if (heroDone.current) develop.progress(1);
            else if (onLoad)
              whenHeroReady().then(() => active && develop.play());

            // 2. Parallax: drift through the photo's layout position
            addParallax(parallaxRef.current, anchorRef.current, depth);

            return () => {
              active = false;
              photo.removeAttribute("data-developed");
            };
          },
        );
    },
    { scope: anchorRef },
  );

  return (
    <div
      ref={anchorRef}
      className={styles.anchor}
      data-depth={depth}
      data-phone={mobile === false ? "off" : undefined}
      style={{
        ...placement({ x, y, width, mobile }),
        "--rot": `${rotate}deg`,
        "--ratio": ratio,
        "--speed": speed,
        zIndex: z,
      }}
    >
      <div ref={parallaxRef} className={styles.parallax}>
        <div className={styles.frame}>
          {/* Phones: two plain images, one fading in over the other */}
          <div
            className={styles.phonePrint}
            data-ready={ready}
            data-seen={seen}
            data-hero={onLoad || undefined}
          >
            {/* eslint-disable @next/next/no-img-element -- already optimised */}
            <img
              className={styles.phoneUndeveloped}
              src={undeveloped(image)}
              alt=""
              loading={onLoad ? "eager" : "lazy"}
            />
            <img
              className={styles.phoneSharp}
              src={onLoad || ready ? src : undefined}
              alt={alt}
              decoding="async"
            />
            {/* eslint-enable @next/next/no-img-element */}
          </div>

          {/* Desktop: the ink blots */}
          <svg
            ref={photoRef}
            className={styles.photo}
            viewBox={`0 0 ${canvas.width} ${canvas.height}`}
            preserveAspectRatio="none"
            role="img"
            aria-label={alt}
            data-ready={ready}
          >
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
                      className={styles.blot}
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
              className={styles.undeveloped}
              href={onLoad || ready ? src : undefined}
              width="100%"
              height="100%"
              preserveAspectRatio="xMidYMid slice"
              filter={`url(#undeveloped-${id})`}
            />
            <image
              className={styles.sharp}
              href={onLoad || ready ? src : undefined}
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
