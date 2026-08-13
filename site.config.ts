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
};
