"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./Music.module.css";

const thumbFor = (v) =>
  v.thumb ?? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;

/**
 * A photo-book take on a YouTube carousel: one big print you can play,
 * and a row of small prints underneath to pick from.
 *
 * Nothing loads from YouTube until someone presses play (privacy-enhanced
 * youtube-nocookie domain), so the page stays light.
 */
export default function VideoBook({ videos }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const video = videos[active];

  function choose(i) {
    setActive(i);
    setPlaying(false);
  }

  return (
    <div className={styles.book}>
      <figure className={styles.feature}>
        <div className={styles.screen}>
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className={styles.play}
              onClick={() => setPlaying(true)}
              aria-label={`Play ${video.title}`}
            >
              <Image
                src={thumbFor(video)}
                alt=""
                fill
                sizes="(max-width: 760px) 92vw, 60vw"
              />
              <span className={styles.playIcon} aria-hidden="true" />
            </button>
          )}
        </div>
        <figcaption className={styles.featureCaption}>
          <span className={styles.title}>{video.title}</span>
          <span className={styles.note}>{video.note}</span>
        </figcaption>
      </figure>

      <ul className={styles.strip} aria-label="More videos">
        {videos.map((v, i) => (
          <li key={v.id}>
            <button
              type="button"
              className={styles.print}
              onClick={() => choose(i)}
              aria-pressed={i === active}
            >
              <span className={styles.printImage}>
                <Image src={v.preview} alt="" fill sizes="12rem" />
              </span>
              <span className={styles.printTitle}>{v.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
