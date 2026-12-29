import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export { placement } from "./placement";

gsap.registerPlugin(ScrollTrigger);

/*
 * Shared depth layers for everything in the scrapbook scene.
 *
 * speed: how far it drifts per pixel scrolled. Positive lags behind the page
 *        (feels far away), negative rushes past it (feels close). Everything
 *        on a layer moves at the same rate, so it holds together as one sheet.
 * z:     stacking order. Copy sits on "middle", so close prints slide over
 *        the words and far prints slide under them.
 */
export const DEPTHS = {
  far: { speed: 0.25, z: 1 },
  middle: { speed: 0.12, z: 2 },
  // z 3 is the still "page" layer (see components/Panel) for things you click
  close: { speed: -0.15, z: 4 },
};

// Drift `target` through its layout position while `trigger` crosses the screen.
// The distance includes the trigger's own height: without it, tall and short
// things on the same layer move at different speeds and slide apart.
// Call inside useGSAP so it's cleaned up automatically.
//
// Desktop only: phones are a single still column (see placement.js), and touch
// scrolling outruns JS, which makes parallax there look shaky.
//
// The CSS on .parallax (Photo and Copy) works out the same position for an
// unscrolled page, so nothing jumps when this takes over. Change the maths in
// one and you need to change the other.
export function addParallax(target, trigger, depth) {
  const { speed } = DEPTHS[depth];
  const travel = () => speed * (window.innerHeight + trigger.offsetHeight);

  gsap.matchMedia().add("(min-width: 761px)", () => {
    gsap.fromTo(
      target,
      { y: () => -travel() / 2 },
      {
        y: () => travel() / 2,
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
  });
}
