/*
 * CSS variables for placing something in the scene.
 * Desktop: x (% from left), y (vh from scene top), width (vw).
 *
 * Phones (under 760px) are one plain column in the order things are written,
 * so nothing can overlap. mobile: optional { y, width }, both in vw, where
 * y is the gap above. mobile={false} leaves a photo off phones altogether.
 */
export function placement({ x, y, width, mobile = {} }) {
  return {
    "--x": x,
    "--y": y,
    "--w": width,
    "--my": mobile.y != null ? `${mobile.y}vw` : undefined,
    "--mw": mobile.width != null ? `${mobile.width}vw` : undefined,
  };
}
