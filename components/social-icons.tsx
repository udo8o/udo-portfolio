import { Instagram, Linkedin, Youtube, type LucideIcon } from "lucide-react";

// lucide-react is pinned to 0.577.0 in package.json (not the current
// 1.x) because 1.x removed all brand/social icons (Instagram,
// LinkedIn, GitHub, etc.) entirely — likely a trademark-related
// decision. These are simple monochrome line glyphs, not the
// official brand marks, which is exactly the "no coloured brand
// logos" treatment this component needs.
const ICONS: Record<string, LucideIcon> = {
  Instagram: Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
};

interface SocialIconsProps {
  socials: { label: string; url: string }[];
  className?: string;
}

/**
 * Icons only, no visible label text — aria-label carries the name for
 * screen readers. Monochrome, stroke-based, inherit currentColor by
 * design (lucide-react's whole reason for existing), so they pick up
 * the site's wall-label grey / gallery white exactly like any other
 * text element, with no brand colours anywhere. Hover is a plain
 * colour transition, matching every other hover state on the site —
 * no scale, no bounce, no new motion introduced.
 *
 * A label without a matching icon (e.g. a future platform not in
 * ICONS) is silently skipped rather than rendering a broken icon —
 * see CONTENT-GUIDE.md for what that means in practice.
 */
export function SocialIcons({ socials, className = "" }: SocialIconsProps) {
  return (
    <div className={`flex items-center gap-5 ${className}`}>
      {socials.map((social) => {
        const Icon = ICONS[social.label];
        if (!Icon) return null;
        return (
          <a
            key={social.label}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="text-wall-label transition-colors duration-300 hover:text-gallery"
          >
            <Icon size={18} strokeWidth={1.5} />
          </a>
        );
      })}
    </div>
  );
}
