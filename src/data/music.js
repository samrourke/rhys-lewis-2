/*
 * Music chapter content.
 *
 * ⚠️ PLACEHOLDERS: swap the Spotify link for the album once it has one,
 * and replace the videos with real YouTube ids. While `thumb` is set the
 * print uses that local photo; remove it to use YouTube's own thumbnail.
 */

// Any Spotify share link works: artist, album, track or playlist.
// Currently the artist page from src/config/site.js.
export const spotify = {
  url: "https://open.spotify.com/artist/4T2k9bgIoC8bbqjqiEl9vZ",
  title: "Rhys Lewis on Spotify",
};

export const videos = [
  { id: "VIDEO_ID_1", title: "Forever Changed", note: "Official video", thumb: "/photos/piano.jpg" },
  { id: "VIDEO_ID_2", title: "Song title two", note: "Live at …", thumb: "/photos/hero.jpg" },
  { id: "VIDEO_ID_3", title: "Song title three", note: "Lyric video", thumb: "/photos/fire.jpg" },
  { id: "VIDEO_ID_4", title: "Song title four", note: "Acoustic", thumb: "/photos/vinyl.jpg" },
  { id: "VIDEO_ID_5", title: "Song title five", note: "Behind the album", thumb: "/photos/hug.jpg" },
];
