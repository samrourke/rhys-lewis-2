import Link from "next/link";

import { site } from "@/src/config/site";
import Socials from "../Socials/socials";
import styles from "./Footer.module.css";

// Same order as the icons in the old footer sketch
const SOCIALS = ["Spotify", "Apple", "YouTube", "Instagram", "X", "Facebook"];

/**
 * The back cover of the scrapbook: a torn blue page with the album
 * sign-off, the chapters, socials and the logo signed across the bottom.
 * Everything comes from src/config/site.js.
 */
export default function Footer() {
  // Hide links that don't have a URL yet (e.g. Merch)
  const nav = site.nav.filter((link) => link.href);

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        {/* The logo and album title as a stencil, so it takes the footer's cream colour */}
        <div className={styles.logo} role="img" aria-label={site.name} />
        <div className={styles.album} role="img" aria-label={site.name} />

        <nav className={styles.nav} aria-label="Footer navigation">
          <ul>
            {nav.map((link) => (
              <li key={link.id}>
                {link.external ? (
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.name}
                  </a>
                ) : (
                  <Link href={link.href}>{link.name}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <Socials className={styles.socials} links={SOCIALS} size={44} />

      <div className={styles.bottom}>
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
        <a href="#main" className={styles.toTop}>
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
