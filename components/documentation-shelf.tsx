import Image from "next/image";
import { wallLabelClass } from "@/components/wall-label";
import { fileExists } from "@/lib/images";
import type { ProjectResource } from "@/lib/types";

interface DocumentationShelfProps {
  items?: ProjectResource[];
  accentColor: string;
}

/**
 * The "project defines what exists, not the template" rule made
 * visible: a project with only research notes renders a short list;
 * one with a full process archive renders a fuller shelf. Visual
 * items (photo/sketch/drawing) render as real images the moment the
 * referenced file exists in /public, falling back to an
 * accent-tinted placeholder per-item until then — so a shelf can be
 * half real photos, half placeholders, as documentation comes in.
 */
export function DocumentationShelf({ items, accentColor }: DocumentationShelfProps) {
  if (!items || items.length === 0) return null;

  const visual = items.filter((item) =>
    ["photo", "sketch", "drawing"].includes(item.type)
  );
  const linked = items.filter((item) =>
    ["document", "publication", "audio", "video"].includes(item.type)
  );

  return (
    <div className="my-12">
      <h3 className={wallLabelClass}>Documentation</h3>

      {visual.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {visual.map((item, i) => {
            const hasImage = fileExists(item.src);
            return (
              <figure key={i} className="relative">
                <div className="relative aspect-square overflow-hidden">
                  {hasImage ? (
                    <Image
                      src={item.src}
                      alt={item.caption ?? ""}
                      fill
                      sizes="(min-width: 640px) 33vw, 50vw"
                      className="object-cover"
                    />
                  ) : (
                    <div
                      className="h-full w-full"
                      style={{
                        background: `radial-gradient(ellipse 70% 60% at 40% 25%, ${accentColor}33, transparent 60%), #0D0B0A`,
                      }}
                    />
                  )}
                </div>
                {item.caption && (
                  <figcaption className="mt-1.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-wall-label">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      )}

      {linked.length > 0 && (
        <ul className="mt-4 flex flex-col gap-2">
          {linked.map((item, i) => (
            <li key={i}>
              <a
                href={item.src}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-sm text-gallery/90 underline decoration-hairline underline-offset-4 hover:text-gallery"
              >
                {item.caption ?? item.type}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
