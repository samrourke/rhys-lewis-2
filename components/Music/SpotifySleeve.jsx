import styles from "./Music.module.css";

// open.spotify.com/album/ID?si=… → open.spotify.com/embed/album/ID
function toEmbed(url) {
  const { pathname } = new URL(url);
  return `https://open.spotify.com/embed${pathname}?theme=0`;
}

/**
 * The Spotify player, taped into the scrapbook on a paper card.
 * The iframe is lazy, so Spotify only loads when you scroll near it.
 */
export default function SpotifySleeve({ url, title }) {
  return (
    <figure className={styles.sleeve}>
      <span className={styles.tape} aria-hidden="true" />
      <iframe
        className={styles.spotify}
        src={toEmbed(url)}
        title={title}
        width="100%"
        height="452"
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      />
      <figcaption className={styles.caption}>Press play</figcaption>
    </figure>
  );
}
