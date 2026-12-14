import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export { placement } from "./placement";

gsap.registerPlugin(ScrollTrigger);

/*
 * Shared depth layers for everything in the scrapbook scene.
 *
 * speed: how far it drifts while crossing the screen, as a fraction of the
 *        viewport height. Positive lags behind the page (feels far away),
 *        negative rushes past it (feels close).
 * z:     stacking order. Copy sits on "middle", so close prints slide over
 *        the words and far prints slide under them.
 */
export const DEPTHS = {
  far: { speed: 0.35, z: 1 },
  middle: { speed: 0.12, z: 2 },
  // z 3 is the still "page" layer (see components/Panel) for things you click
  close: { speed: -0.2, z: 4 },
};

// Drift `target` through its layout position while `trigger` crosses the screen.
// Call inside useGSAP so it's cleaned up automatically.
export function addParallax(target, trigger, depth) {
  const { speed } = DEPTHS[depth];

  gsap.fromTo(
    target,
    { y: () => (-speed * window.innerHeight) / 2 },
    {
      y: () => (speed * window.innerHeight) / 2,
      ease: "none",
      scrollTrigger: {
        trigger,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    },
  );
}
