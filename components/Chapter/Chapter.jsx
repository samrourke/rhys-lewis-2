import styles from "./Chapter.module.css";

/**
 * One chapter of the scrapbook: a tall canvas that Photos and Copy are
 * positioned inside, plus (optionally) a Panel of real content in the
 * normal page flow.
 *
 *  - id:           anchor for nav links, e.g. /#tour
 *  - height:       minimum height in vh on desktop (room for the photos)
 *  - mobileHeight: the same on phones
 *  - scaled:       measure height and every `y` in vw instead of vh on
 *                  desktop, so the layout keeps its shape in any window
 *
 * If a Panel's content is taller than `height`, the chapter simply grows.
 */
export default function Chapter({
  id,
  label,
  height = 150,
  mobileHeight = 150,
  scaled = false,
  children,
}) {
  return (
    <section
      id={id}
      aria-label={label}
      className={`${styles.chapter} ${scaled ? styles.scaled : ""}`}
      style={{ "--h": height, "--mh": mobileHeight }}
    >
      {children}
    </section>
  );
}
