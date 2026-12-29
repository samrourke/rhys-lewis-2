import Chapter from "@/components/Chapter/Chapter";
import Panel from "@/components/Panel/Panel";
import Photo from "@/components/Photo/photo";
import Copy from "@/components/Copy/Copy";
import copy from "@/components/Copy/Copy.module.css";
import SpotifySleeve from "./SpotifySleeve";
import VideoBook from "./VideoBook";
import { spotify, videos } from "@/src/data/music";

const PORTRAIT = 1591 / 2400;

/*
 * Two still panels in a zig-zag: the Spotify sleeve on the right beside
 * the heading, then the video book across the middle. Prints fill the
 * gaps either side. Same props as the home page; y is in vw (`scaled`).
 */
const PHOTOS = [
  // {
  //   image: "/photos/flowers.jpg",
  //   alt: "",
  //   ratio: 1609 / 2400,
  //   depth: "close",
  //   x: 14,
  //   y: 19.5,
  //   width: 17,
  //   rotate: -2.5,
  //   mobile: { x: 62, y: 3, width: 30 },
  // },
  {
    image: "/photos/arms.jpg",
    alt: "",
    ratio: PORTRAIT,
    depth: "far",
    x: 9,
    y: 59,
    width: 14,
    rotate: 3,
    mobile: { x: 5, y: 58, width: 30 },
  },
  {
    image: "/photos/dance.jpg",
    alt: "",
    ratio: 2400 / 1702,
    depth: "far",
    x: 72,
    y: 46,
    width: 24,
    rotate: 2,
    mobile: { x: 6, y: 81, width: 52 },
  },
  // {
  //   image: "/photos/rhysProfileLeft.jpg",
  //   alt: "",
  //   ratio: 1712 / 2400,
  //   depth: "close",
  //   x: 3,
  //   y: 62,
  //   width: 16,
  //   rotate: -2.5,
  //   mobile: { x: 62, y: 80, width: 30 },
  // },
];

/**
 * The Music chapter. Used on the home page (as an <h2>) and can be used
 * on its own page as the <h1>, via `headingLevel={1}`.
 */
export default function MusicChapter({ headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;

  return (
    <Chapter id="listen" label="Music" height={98} mobileHeight={100} scaled>
      {PHOTOS.map((p) => (
        <Photo key={p.image} {...p} />
      ))}

      <Copy x={8} y={4} width={44} mobile={{ x: 6, y: 4, width: 60 }}>
        {/* <p className={copy.eyebrow}>Listen</p> */}
        <Heading className={copy.huge}>Music</Heading>
      </Copy>

      <Panel x={36} y={18} width={48} mobile={{ y: 26 }}>
        <SpotifySleeve {...spotify} />
      </Panel>

      <Panel x={20} y={5} width={56} mobile={{ y: 24 }}>
        <VideoBook videos={videos} />
      </Panel>
    </Chapter>
  );
}
