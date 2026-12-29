import styles from "./page.module.css";
import Photo from "@/components/Photo/photo";
import Copy from "@/components/Copy/Copy";
import copy from "@/components/Copy/Copy.module.css";
import Image from "next/image";
import TourChapter from "@/components/Tour/TourChapter";
import MusicChapter from "@/components/Music/MusicChapter";
import Underline from "@/components/Underline/Underline";
import Socials from "@/components/Socials/socials";

/*
 * Scrapbook layout. Photos and copy share the same layout props and
 * depth layers, so the words sit between the prints in 3D.
 *
 * x: left edge in % · y: top edge in vw · width: in vw · rotate: degrees
 * depth: far | middle | close (see DEPTHS in src/lib/depth.js)
 * mobile: { y, width } for phones (under 760px), which are one plain column:
 *         y is the gap above, both in vw. mobile: false leaves it off phones
 *
 * Neighbouring prints deliberately overlap in height but sit on different
 * depths: as you scroll they slide past each other at different speeds,
 * which is what sells the 3D.
 */
const PORTRAIT = 1591 / 2400;

const HERO = {
  image: "/photos/hero.jpg",
  alt: "Rhys Lewis",
  ratio: 2400 / 1688,
  depth: "middle",
  x: 20,
  y: 11,
  width: 60,
  rotate: 0,
  reveal: "load",
  mobile: { y: 5, width: 90 },
};

const PHOTOS = [
  // {
  //   image: "/photos/arms.jpg",
  //   alt: "A couple with their arms around each other",
  //   ratio: PORTRAIT,
  //   depth: "close",
  //   x: 50,
  //   y: 48,
  //   width: 24,
  //   rotate: 2,
  //   mobile: { x: 50, y: 42 },
  // },
  {
    image: "/photos/fire.jpg",
    alt: "A couple looking at the sky by a fire",
    ratio: 2400 / 1594,
    depth: "far",
    x: 70,
    y: 71,
    width: 26,
    rotate: 0,
    mobile: false,
  },
  {
    image: "/photos/hug.jpg",
    alt: "A couple hugging",
    ratio: PORTRAIT,
    depth: "close",
    x: 10,
    y: 80,
    width: 22,
    rotate: 1.3,
    mobile: false,
  },
  {
    image: "/photos/pianoFramed.jpg",
    alt: "Two people playing piano together",
    ratio: 2400 / 1702,
    depth: "close",
    x: 30,
    y: 115,
    width: 40,
    rotate: 1,
    mobile: { y: 24, width: 90 },
  },
  // {
  //   image: "/photos/vinyl.jpg",
  //   alt: "A couple in front of a record player",
  //   ratio: 2400 / 1611,
  //   depth: "far",
  //   x: 62,
  //   y: 99,
  //   width: 28,
  //   rotate: 0.2,
  //   mobile: { x: 44, y: 134 },
  // },
];

const streamingLinks = ["Spotify", "Apple", "YouTube"];

export default function Home() {
  return (
    <>
      <section
        className={styles.scene}
        aria-label="Forever Changed, the new album"
      >
        {/* Same layer as the portrait, so the name and the face move as one */}
        <Copy
          x={5}
          y={0}
          width={90}
          reveal="load"
          mobile={{ y: 5, width: 90 }}
        >
          <h1 className={styles.logo}>
            <Image
              src="/rhys-logo.png"
              height={752}
              width={9000}
              alt="Rhys Lewis"
              sizes="(max-width: 760px) 190vw, 90vw"
              preload
            />
          </h1>
        </Copy>

        <Photo {...HERO} />

        {/* One lockup in one Copy, so it all shares a centre and can't drift apart */}
        <Copy
          x={5}
          y={62}
          width={90}
          align="center"
          mobile={{ y: 9, width: 90 }}
        >
          <h2 className={styles.lockupLine}>The new album</h2>
          <Image
            className={styles.albumWide}
            src="/album-title.png"
            height={752}
            width={9000}
            alt="Forever Changed"
            sizes="90vw"
          />
          {/* Phones: the same lettering on two lines, twice the size */}
          <div
            className={styles.albumStacked}
            role="img"
            aria-label="Forever Changed"
          >
            <span />
            <span />
          </div>
          <p className={styles.lockupLine}>Out now</p>

          <Socials
            className={styles.streaming}
            links={streamingLinks}
            size={52}
          />

          <a
            href="https://rhyslewis.os.fan/sign-up-to-rhys-lewis-mailer"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.signUp}
          >
            <span className={`${copy.big} ${styles.signUpWords}`}>
              <em>Sign up</em>
              <Underline />
            </span>
            <span className={styles.signUpNote}>
              For exclusive mailing list access
            </span>
          </a>
        </Copy>

        {PHOTOS.map((p) => (
          <Photo key={p.image} {...p} />
        ))}
      </section>

      <MusicChapter />
      <TourChapter />
    </>
  );
}
