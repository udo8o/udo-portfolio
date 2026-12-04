import { wallLabelClass } from "@/components/wall-label";

interface ExternalLinksProps {
  links?: { label: string; url: string }[];
  heading?: string;
}

/**
 * The single home for anything that lives outside this site: press
 * articles, exhibition pages, GitHub repos, Spotify releases,
 * downloadable PDFs. One flat list, one heading, near the bottom of
 * the project page — deliberately doesn't try to distinguish "press"
 * from "external link" as separate concepts, while allowing a project
 * to clarify the kind of coverage with a custom section heading.
 */
export function ExternalLinks({ links, heading = "Further Reading" }: ExternalLinksProps) {
  if (!links || links.length === 0) return null;

  return (
    <div className="my-12 border-t border-hairline pt-10">
      <h3 className={`${wallLabelClass} mb-4`}>{heading}</h3>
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
