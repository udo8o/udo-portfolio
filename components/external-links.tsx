import { wallLabelClass } from "@/components/wall-label";

interface ExternalLinksProps {
  links?: { label: string; url: string }[];
}

/**
 * The single home for anything that lives outside this site: press
 * articles, exhibition pages, GitHub repos, Spotify releases,
 * downloadable PDFs. One flat list, one heading, near the bottom of
 * the project page — deliberately doesn't try to distinguish "press"
 * from "external link" as separate concepts, since a label like
 * "The Guardian Nigeria — Feature" already does that job in plain
 * language without needing a second field in the schema.
 */
export function ExternalLinks({ links }: ExternalLinksProps) {
  if (!links || links.length === 0) return null;

  return (
    <div className="my-12 border-t border-hairline pt-10">
      <h3 className={`${wallLabelClass} mb-4`}>Further Reading</h3>
      <div className="flex flex-col gap-3">
        {links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block font-sans text-[1.05rem] text-gallery/90 underline decoration-hairline underline-offset-4 transition-colors hover:text-gallery"
          >
            {link.label} ↗
          </a>
        ))}
      </div>
    </div>
  );
}
