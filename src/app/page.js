import styles from "./page.module.css";
import Photo from "@/components/Photo/photo";
import Copy from "@/components/Copy/Copy";
import copy from "@/components/Copy/Copy.module.css";
import Image from "next/image";
import TourChapter from "@/components/Tour/TourChapter";
import MusicChapter from "@/components/Music/MusicChapter";
import Socials from "@/components/Socials/socials";

/*
 * Scrapbook layout. Photos and copy share the same layout props and
 * depth layers, so the words sit between the prints in 3D.
 *
 * x: left edge in % · y: top edge in vh · width: in vw · rotate: degrees
 * depth: far | middle | close (see DEPTHS in src/lib/depth.js)
 * mobile: { x, y, width } in the same units, for phones (under 760px)
 *
 * Neighbouring prints deliberately overlap in height but sit on different
 * depths: as you scroll they slide past each other at different speeds,
 * which is what sells the 3D.
 */
const PORTRAIT = 1591 / 2400;

const PHOTOS = [
  {
    image: "/photos/hero.jpg",
    alt: "Rhys Lewis",
    ratio: 2400 / 1688,
    depth: "middle",
    x: 25,
    y: 8,
    width: 54,
    rotate: 0,
    reveal: "load",
    mobile: { x: 4, y: 5 },
  },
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
    x: 66,
    y: 72,
    width: 28,
    rotate: 0,
    mobile: { x: 6, y: 62 },
  },
  {
    image: "/photos/hug.jpg",
    alt: "A couple hugging",
    ratio: PORTRAIT,
    depth: "close",
    x: 14,
    y: 108,
    width: 22,
    rotate: 1.3,
    mobile: { x: 10, y: 100 },
  },
  {
    image: "/photos/pianoFramed.jpg",
    alt: "Two people playing piano together",
    ratio: 2400 / 1702,
    depth: "close",
    x: 12,
    y: 200,
    width: 44,
    rotate: 0,
    mobile: { x: 8, y: 140 },
  },
  {
    image: "/photos/vinyl.jpg",
    alt: "A couple in front of a record player",
    ratio: 2400 / 1611,
    depth: "far",
    x: 60,
    y: 162,
    width: 30,
    rotate: 0.2,
    mobile: { x: 44, y: 118 },
  },
];

const streamingLinks = ["Spotify", "Apple", "YouTube"];

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <Image
          className={styles.centeredImg}
          src={"/rhys-logo.png"}
          height={752}
          width={9000}
          alt="logo"
        />
      </section>
      <section className={styles.scene} aria-label="Photographs">
        <h1 className="visuallyHidden">Rhys Lewis</h1>
        {PHOTOS.map((p) => (
          <Photo key={p.image} {...p} />
        ))}

        {/* Tucks under the arms print, which slides over it */}
        <Copy x={15} y={90} width={48} mobile={{ x: 6, y: 36 }}>
          {/* <p className={copy.eyebrow}>The new album</p> */}

          <h2 className={copy.big}>THE NEW ALBUM</h2>
        </Copy>
        <Copy x={0} y={100} width={100} mobile={{ x: 6, y: 36 }}>
          <Image
            src={"/album-title.png"}
            height={752}
            width={9000}
            alt="title"
            className={styles.centeredImg}
          />
        </Copy>

        {/* Floats over the far prints as they drift past */}
        <Copy x={100} y={113} width={48} mobile={{ x: 8, y: 85, width: 84 }}>
          <p className={copy.big}>OUT NOW</p>
        </Copy>
        <Copy x={20} y={162} width={34} mobile={{ x: 8, y: 168, width: 84 }}>
          <p className={copy.big}>
            <em>Streaming</em>
          </p>
          <a className={copy.link} href="#listen">
            Listen now
          </a>
          <Socials links={streamingLinks} size={60} />
        </Copy>
        <Copy x={82} y={195} width={34} mobile={{ x: 8, y: 168, width: 84 }}>
          <a
            href="https://rhyslewis.os.fan/sign-up-to-rhys-lewis-mailer"
            target="_blank"
            className={copy.big}
          >
            {" "}
            <em className={copy.link}>To get exclusive mailing list access</em>
          </a>
        </Copy>
        <Copy x={80} y={202} width={34} mobile={{ x: 8, y: 168, width: 84 }}>
          <a
            href="https://rhyslewis.os.fan/sign-up-to-rhys-lewis-mailer"
            target="_blank"
            className={copy.big}
          >
            <em> Sign Up</em>
          </a>
        </Copy>
      </section>

      <MusicChapter />
      <TourChapter />
    </>
  );
}
