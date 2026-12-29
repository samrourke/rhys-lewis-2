import Chapter from "@/components/Chapter/Chapter";
import Panel from "@/components/Panel/Panel";
import Photo from "@/components/Photo/photo";
import Title from "@/components/Title/Title";
import Dates from "./Dates";
import { artist, tourDates } from "@/src/data/tour";

const PORTRAIT = 1591 / 2400;

/*
 * Prints that frame the dates. Same props as on the home page; y is in vw
 * (`scaled`), so the gaps hold in any window shape.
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
    ratio: 387 / 516,
    depth: "close",
    x: 66,
    y: 23,
    width: 20,
    rotate: 2,
    mobile: { y: 16, width: 62 },
  },
  {
    image: "/photos/vinyl.jpg",
    alt: "",
    ratio: 2400 / 1611,
    depth: "middle",
    x: 66,
    y: 62,
    width: 24,
    rotate: -2,
    mobile: false,
  },
];

/**
 * The Tour chapter. Used on the home page (as an <h2>) and on its own at
 * /tour (as the page's <h1>, via `headingLevel={1}`).
 */
export default function TourChapter({ headingLevel = 2 }) {
  return (
    <Chapter id="tour" label="Tour" height={82} scaled>
      <Title word="Live" level={headingLevel} />

      <Panel x={10} y={28} width={44} mobile={{ y: 13 }}>
        <Dates />
      </Panel>

      {/* After the dates, so on phones the print closes the chapter */}
      {PHOTOS.map((p) => (
        <Photo key={p.image} {...p} />
      ))}
    </Chapter>
  );
}
