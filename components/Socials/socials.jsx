import styles from "./socials.module.css";
import { site } from "@/src/config/site";

/**
 * Round social icons, picked by platform name from site.socials.
 *
 *  <Socials links={["Spotify", "Apple"]} size={48} />
 *
 * The icon is drawn in the text colour (`currentColor`) through a CSS
 * mask, so it's cream on the blue footer and blue on the page without
 * needing separate artwork. size is in px (a "60px" string works too).
 */
export default function Socials({ links, size = 60, className = "" }) {
  const px = parseFloat(size);

  return (
    <ul className={`${styles.socials} ${className}`} style={{ "--size": `${px}px` }}>
      {links.map((name) => {
        const social = site.socials.find((s) => s.platform === name);
        if (!social?.link) return null;

        return (
          <li key={name}>
            <a
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label={`${social.platform} (opens in a new tab)`}
            >
              <span
                className={styles.icon}
                style={{ "--icon": `url("${social.image}")` }}
                aria-hidden="true"
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
