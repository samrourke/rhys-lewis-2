/* ============================================================
   SITE CONFIG  —  Fill this in first on every new project.
   Metadata, sitemap, robots, nav, footer and structured data
   all read from here, so nothing else needs hunting down.
   ============================================================ */

export const site = {
  name: "Rhys Lewis",
  // Used as the default <title> on the home page. Lead with what
  // the business does + where, then the brand name.
  title: "Rhys Lewis",
  // ~150–160 characters. Written for humans; shown in search results.
  description:
    "Rhys Lewis is a British singer-songwriter and multi-instrumentalist signed to Decca Records. His debut studio album Things I Chose to Remember was released in July 2020. His second studio album Corner of the Sky was released on 20 January 2023 and his third album, Forever Changed, was released in early 2027",

  // Production URL, no trailing slash. Drives canonicals, OG urls & sitemap.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.rhyslewisofficial.com",

  locale: "en_GB",
  lang: "en-GB",

  // Social share image in /public. Ideal size: 1200 × 630.
  ogImage: {
    url: "/World.png",
    width: 980,
    height: 980,
    alt: "Site Name",
  },

  // Browser UI colour on mobile — usually matches --background.
  themeColor: "#fdf9ef",

  // Contact details — used in the footer and structured data.
  email: "",
  phone: "", // e.g. "+44 20 1234 5678"

  // Leave any blank to omit.
  address: {
    street: "",
    locality: "London",
    postcode: "",
    country: "GB",
  },

  // Full URLs. Linked in the footer and listed as `sameAs` for Google.
  socials: [
    {
      platform: "Instagram",
      link: "https://www.instagram.com/rhyslewismusic/?hl=en",
      image: "/Socials/insta-cropped.svg",
    },

    {
      platform: "Spotify",
      link: "https://open.spotify.com/artist/4T2k9bgIoC8bbqjqiEl9vZ?si=yIdPNfZMRnOp-Dlg5LswkA",
      image: "/Socials/spotify-cropped.svg",
    },

    {
      platform: "Facebook",
      link: "https://www.facebook.com/rhyslewismusic/?locale=en_GB",
      image: "/Socials/facebook-cropped.svg",
    },
    {
      platform: "X",
      link: "https://x.com/rhyslewismusic?lang=en",
      image: "/Socials/x-cropped.svg",
    },
    {
      platform: "YouTube",
      link: "https://www.youtube.com/channel/UCjMKmZ1sW-S5ouP2ddgEHrw",
      image: "/Socials/youtube-cropped.svg",
    },
    {
      platform: "Apple",
      link: "https://music.apple.com/gb/artist/rhys-lewis/640973699",
      image: "/Socials/apple.svg",
    },
  ],

  // schema.org type — e.g. "LocalBusiness", "ProfessionalService",
  // "WeddingService", "MusicGroup", "Person", "Organization".
  schemaType: "MusicGroup",
  priceRange: "", // e.g. "££" or "£450 - £750"

  nav: [
    { name: "Home", href: "/", id: "home" },
    { name: "Tour", href: "/tour", id: "tour" },
    { name: "Music", href: "/#listen", id: "listen" },
    // External store.
    {
      name: "Store",
      href: "https://shop.rhyslewisofficial.com/",
      id: "merch",
      external: true,
    },
  ],
};

// [{ name, href }] for every social with a link (used by JsonLd's sameAs)
export const socialLinks = site.socials
  .filter((s) => s.link)
  .map((s) => ({ name: s.platform, href: s.link }));
