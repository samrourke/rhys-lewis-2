import { pageMetadata } from "@/src/lib/metadata";
import MusicChapter from "@/components/Music/MusicChapter";

export const metadata = pageMetadata({
  title: "Music",
  description:
    "Spotify playlist and recent releases on YouTube from Rhys Lewis",
  path: "/music",
});

export default function Music() {
  return (
    <div style={{ paddingTop: "6rem" }}>
      <MusicChapter headingLevel={1} />
    </div>
  );
}
