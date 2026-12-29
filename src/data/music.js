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
  {
    id: "4GfygpJdJTI",
    title: "Goodbye Forever",
    note: "Official",
    thumb: "/photos/goodbye_thumb.jpg",
    preview: "/photos/goodbye_thumb-500.jpg",
  },
  {
    id: "GTP1HkobD8s",
    title: "Stranger",
    note: "Official",
    thumb: "/photos/stranger_thumb.jpg",
    preview: "/photos/stranger_thumb-500.jpg",
  },
  {
    id: "alFm-5Nz2qY",
    title: "So Long Ago",
    note: "Official",
    thumb: "/photos/soLong_thumb.jpg",
    preview: "/photos/soLong_thumb-500.jpg",
  },
  {
    id: "ltLRZ_TDsqY",
    title: "I Forget Where We Were",
    note: "Acoustic Cover",
    thumb: "/photos/iForget_thumb.jpg",
    preview: "/photos/iForget_thumb-500.jpg",
  },
  {
    id: "mLZJ42Dp8F0",
    title: "Love In A Modern Age",
    note: "Live Session",
    thumb: "/photos/loveInAModernAge_thumb.jpg",
    preview: "/photos/loveInAModernAge_thumb-500.jpg",
  },
];
