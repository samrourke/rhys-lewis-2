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
 * gaps either side. Same props as the home page and Tour chapter.
 */
const PHOTOS = [
  {
    image: "/photos/flowers.jpg",
    alt: "",
    ratio: 1609 / 2400,
    depth: "close",
    x: 10,
    y: 34,
    width: 15,
    rotate: -2.5,
    mobile: { x: 56, y: 9, width: 40 },
  },
  // {
  //   image: "/photos/arms.jpg",
  //   alt: "",
  //   ratio: PORTRAIT,
  //   depth: "close",
  //   x: 36,
  //   y: 48,
  //   width: 14,
  //   rotate: 3,
  //   mobile: { x: 66, y: 58, width: 30 },
  // },
  {
    image: "/photos/dance.jpg",
    alt: "",
    ratio: 2400 / 1702,
    depth: "far",
    x: 76,
    y: 86,
    width: 22,
    rotate: 2,
    mobile: { x: 4, y: 74, width: 46 },
  },
  {
    image: "/photos/rhysProfileLeft.jpg",
    alt: "",
    ratio: 1712 / 2400,
    depth: "close",
    x: 3,
    y: 112,
    width: 15,
    rotate: -2.5,
    mobile: { x: 56, y: 166, width: 32 },
  },
];

/**
 * The Music chapter. Used on the home page (as an <h2>) and can be used
 * on its own page as the <h1>, via `headingLevel={1}`.
 */
export default function MusicChapter({ headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;

  return (
    <Chapter id="listen" label="Music" height={165} mobileHeight={200}>
      {PHOTOS.map((p) => (
        <Photo key={p.image} {...p} />
      ))}

      <Copy x={8} y={6} width={44} mobile={{ x: 6, y: 4, width: 60 }}>
        {/* <p className={copy.eyebrow}>Listen</p> */}
        <Heading className={copy.huge}>Music</Heading>
      </Copy>

      <Panel x={54} y={10} width={34} mobile={{ y: 30 }}>
        <SpotifySleeve {...spotify} />
      </Panel>

      <Panel x={18} y={16} width={56} mobile={{ y: 22 }}>
        <VideoBook videos={videos} />
      </Panel>
    </Chapter>
  );
}
