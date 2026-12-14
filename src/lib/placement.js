/*
 * CSS variables for placing something in the scene.
 * Desktop: x (% from left), y (vh from scene top), width (vw).
 * mobile: optional { x, y, width } in the same units, used under 760px.
 * Anything left out on mobile falls back to a scaled version of desktop.
 */
export function placement({ x, y, width, mobile = {} }) {
  return {
    "--x": x,
    "--y": y,
    "--w": width,
    "--mx": mobile.x != null ? `${mobile.x}%` : undefined,
    "--my": mobile.y != null ? `${mobile.y}vh` : undefined,
    "--mw": mobile.width != null ? `${mobile.width}vw` : undefined,
  };
}
