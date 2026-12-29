import { placement } from "@/src/lib/placement";
import styles from "./Panel.module.css";

/**
 * The still "page" layer of a Chapter, for anything you read or click:
 * tour dates, players, video strips, buttons.
 *
 * Unlike Photo and Copy it never moves with parallax, and it sits in the
 * normal page flow, so the chapter grows to fit however much is in it.
 * Close prints (z 4) can overlap its edges; far prints and copy sit below.
 *
 *  - x: left edge in %, y: gap above it in vh, width in vw
 *  - mobile: { y } to change the gap above in vw on phones (full width there)
 */
export default function Panel({ x = 25, y = 20, width = 50, mobile, children }) {
  return (
    <div
      className={styles.panel}
      style={placement({ x, y, width, mobile })}
    >
      {children}
    </div>
  );
}
