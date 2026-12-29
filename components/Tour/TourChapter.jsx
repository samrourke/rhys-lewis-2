import Chapter from "@/components/Chapter/Chapter";
import Panel from "@/components/Panel/Panel";
import Photo from "@/components/Photo/photo";
import Copy from "@/components/Copy/Copy";
import copy from "@/components/Copy/Copy.module.css";
import Dates from "./Dates";
import { artist, tourDates } from "@/src/data/tour";

const PORTRAIT = 1591 / 2400;

/*
 * Prints that frame the dates. Same props as on the home page.
 * Far prints sit behind the tickets, close ones overlap their edges
 * (clicks pass straight through them).
 */
const PHOTOS = [
  // {
  //   image: "/photos/fire.jpg",
  //   alt: "",
  //   ratio: 2400 / 1594,
  //   depth: "far",
  //   x: 64,
  //   y: 4,
  //   width: 30,
  //   rotate: 1.5,
  //   mobile: { x: 46, y: 3, width: 50 },
  // },
  // {
  //   image: "/photos/flowers.jpg",
  //   alt: "",
  //   ratio: PORTRAIT,
  //   depth: "far",
  //   x: 9,
  //   y: 100,
  //   width: 19,
  //   rotate: 1,
  //   mobile: { x: 58, y: 116, width: 38 },
  // },
  {
    image: "/photos/rhysLive.jpeg",
    alt: "",
    ratio: PORTRAIT,
    depth: "far",
    x: 65,
    y: 22,
    width: 20,
    rotate: 2,
    mobile: { x: 6, y: 120, width: 40 },
  },
  {
    image: "/photos/vinyl.jpg",
    alt: "",
    ratio: 2400 / 1611,
    depth: "middle",
    x: 66,
    y: 106,
    width: 24,
    rotate: -2,
    mobile: { x: 30, y: 150, width: 56 },
  },
];

/**
 * The Tour chapter. Used on the home page (as an <h2>) and on its own at
 * /tour (as the page's <h1>, via `headingLevel={1}`).
 */
export default function TourChapter({ headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;

  return (
    <Chapter id="tour" label="Tour" height={140} mobileHeight={185}>
      {PHOTOS.map((p) => (
        <Photo key={p.image} {...p} />
      ))}

      <Copy x={8} y={6} width={50} mobile={{ x: 6, y: 4, width: 60 }}>
        {/* <p className={copy.eyebrow}>Live</p> */}
        <Heading className={copy.huge}>Live</Heading>
      </Copy>

      <Panel x={10} y={40} width={44} mobile={{ y: 26 }}>
        <Dates />
      </Panel>
    </Chapter>
  );
}
