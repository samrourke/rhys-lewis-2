import { pageMetadata } from "@/src/lib/metadata";
import TourChapter from "@/components/Tour/TourChapter";

export const metadata = pageMetadata({
  title: "Tour",
  description: "Upcoming tour dates and tickets for Rhys Lewis.",
  path: "/tour",
});

export default function Tour() {
  return (
    <div style={{ paddingTop: "6rem" }}>
      <TourChapter headingLevel={1} />
    </div>
  );
}
