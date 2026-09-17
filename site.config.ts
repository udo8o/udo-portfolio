import type { SiteConfig } from "@/lib/types";

/**
 * Changing the homepage's featured project means editing the string
 * below — nothing else. No template changes, no risk of two projects
 * both claiming to be featured.
 */
export const siteConfig: SiteConfig = {
  featuredProjectSlug: "fear-and-faith-ii",
  credibilityLine:
    "Southbank Centre · Meltdown Festival · Lewisham Borough of Culture · The Guardian Nigeria",
  contactEmail: "davidogbuehi00@gmail.com",
  socials: [
    { label: "Instagram", url: "https://instagram.com/udo8o" },
    { label: "LinkedIn", url: "https://linkedin.com/in/david-ogbuehi" },
    { label: "YouTube", url: "https://youtube.com/@udo8o" },
  ],
  // NOTE: the BusinessDay NG link below is a verified, real article
  // URL. The Guardian Nigeria and Culture Custodian pieces are real —
  // both outlets have published on UDO's work — but a specific
  // article URL for either couldn't be independently verified, so
  // these two link to the outlet's homepage rather than a guessed
  // article path. Swap in the direct article links if you have them
  // bookmarked; see CONTENT-GUIDE.md.
  press: [
    {
      label: "BusinessDay NG — Building inclusive futures through creative technology",
      url: "https://businessday.ng/bd-weekender/article/david-ogbuehi-building-inclusive-futures-through-creative-technology/",
    },
    {
      label: "Ogbeuhi champions inclusive art through immersive technology",
      url: "https://guardian.ng/news/ogbuehi-champions-inclusive-art-through-immersive-technology/",
    },
    {
      label: "Feel the future: How UDO is engineering a new reality for live music",
      url: "https://culturecustodian.com/feel-the-future-how-udo-is-engineering-a-new-reality-for-live-music/",
    },
  ],
};
