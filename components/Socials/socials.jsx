import styles from "./socials.module.css";
import { site } from "@/src/config/site";

export default function Socials(links, radius) {
  const socials = site.socials;
  const checkList = links.links;

  return (
    <div className={styles.socials}>
      {checkList.map((s, i) => {
        let val = socials.find((social) => social.platform === s);
        return (
          <a
            key={i}
            href={val.link}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label={val.platform}
            style={{ width: `${radius}px`, height: `${radius}px` }}
          >
            <img
              src={val.image}
              alt={val.platform}
              className={styles.icon}
              style={{ width: `${radius}px`, height: `${radius}px` }}
            />
          </a>
        );
      })}
    </div>
  );
}
