/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Uncomment for static hosting (Firebase / Netlify "out" folder).
  // Remove src/app/api if you do — API routes need a server.
  // output: "export",

  images: {
    formats: ["image/avif", "image/webp"],
    // 95 is for the prints: 75 smooths away the film grain
    qualities: [75, 95],
    // Allow external images, e.g. { protocol: "https", hostname: "cdn.sanity.io" }
    remotePatterns: [
      // YouTube thumbnails for the Music chapter's video book
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
};

module.exports = nextConfig;
