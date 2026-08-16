import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXContent } from "@/lib/mdx";
import { Quote } from "@/components/quote";
import { Gallery } from "@/components/mdx/gallery";
import { ProjectGallery } from "@/components/project-gallery";
import { AudioEmbed } from "@/components/mdx/audio-embed";
import { VideoEmbed } from "@/components/mdx/video-embed";
import { DocumentationShelf } from "@/components/documentation-shelf";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { fileExists, getProjectGalleryImages, isPortrait } from "@/lib/images";
import type { Project } from "@/lib/types";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
  };
}

/**
 * Markdown elements get the same typographic discipline as the rest
 * of the site, set here rather than pulled in via a typography
 * plugin.
 */
function buildMdxComponents(project: Project) {
  return {
    p: (props: React.ComponentProps<"p">) => (
      <p className="mb-6 font-sans text-[1.05rem] leading-[1.7] text-gallery/90" {...props} />
    ),
    h2: (props: React.ComponentProps<"h2">) => (
      <h2 className="mb-4 mt-14 font-display text-2xl text-gallery" {...props} />
    ),
    h3: (props: React.ComponentProps<"h3">) => (
      <h3 className="mb-3 mt-10 font-display text-xl text-gallery" {...props} />
    ),
    ul: (props: React.ComponentProps<"ul">) => (
      <ul className="mb-6 flex flex-col gap-2 pl-5 font-sans text-[1.05rem] leading-[1.7] text-gallery/90" {...props} />
    ),
    li: (props: React.ComponentProps<"li">) => <li className="list-disc" {...props} />,
    a: (props: React.ComponentProps<"a">) => (
      <a
        {...props}
        className={
          "text-gallery/90 hover:text-gallery transition-colors duration-200 hover:underline underline-offset-4 cursor-pointer " +
          // Preserve any className the author provided on the MDX link
          (props.className ? ` ${props.className}` : "")
        }
      />
    ),
    strong: (props: React.ComponentProps<"strong">) => (
      <strong className="font-medium text-gallery" {...props} />
    ),
    // Gallery is bound per-project here so any image in the MDX body
    // that doesn't specify its own accentColor automatically inherits
    // the project's — one less thing to repeat when writing content.
    Gallery: (props: React.ComponentProps<typeof Gallery>) => (
      <Gallery
        {...props}
        images={props.images.map((img) => ({ accentColor: project.accentColor, ...img }))}
      />
    ),
    PullQuote: Quote,
    AudioEmbed,
    VideoEmbed,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allProjects = getAllProjects();
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const prevIndex = (currentIndex - 1 + allProjects.length) % allProjects.length;
  const nextIndex = (currentIndex + 1) % allProjects.length;
  const prev = allProjects[prevIndex];
  const next = allProjects[nextIndex];
  const hasHeroVideo = !!project.heroVideo && fileExists(project.heroVideo);
  const hasHeroImage = fileExists(project.heroImage);
  const hasHeroBanner = !!project.heroBannerImage && fileExists(project.heroBannerImage);
  const isPortraitHero = !hasHeroVideo && hasHeroImage && isPortrait(project.heroImage);
  const videoEmbeds = project.videoEmbeds ?? [];
  const galleryExcludeList = [
    project.heroImage,
    project.heroBannerImage,
    ...(project.galleryExclude ?? []),
  ]
    .filter((value): value is string => Boolean(value))
    .map((value) => value.split("/").pop() ?? value);
  const hasVideoEmbeds = videoEmbeds.length > 0;

  // Special-case: compact layout for the 'fear-and-faith' project when
  // it does not have a cinematic hero video. This collapses the hero
  // spacing so the title sits close under the site header, matching
  // the About page's compact feel. No other project is affected.
  const isCompactProject = project.slug === "fear-and-faith" && !hasHeroVideo;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    creator: { "@type": "Person", name: "Ugochukwu David Ogbuehi" },
    dateCreated: project.year,
    ...(project.location && { locationCreated: project.location }),
    genre: project.medium,
    ...(project.collaborators && { contributor: project.collaborators }),
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Full-screen image before any text — walking into the
          exhibition space before reading the wall text. The hero behaves
          differently depending on the asset type: video fills the width,
          wide images remain wide, and portrait artwork is centred without
          being cropped to force-fit. */}
      {isCompactProject ? (
        // Compact, no large reserved hero area for this project — image
        // sits inline and the flow continues immediately so the title
        // appears ~24–40px beneath the header.
        <div className="w-full px-6 pt-6 md:px-12">
          {hasHeroImage ? (
            <div className="mx-auto w-full max-w-[420px]">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 80vw, 420px"
                  className="object-contain"
                />
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="relative -mt-8 w-full overflow-hidden">
          {hasHeroVideo ? (
            <div className="relative h-[36vh] w-full overflow-hidden md:h-[40vh] lg:h-[44vh]">
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster={hasHeroImage ? project.heroImage : undefined}
                className="h-full w-full object-cover"
              >
                <source src={project.heroVideo} />
              </video>
            </div>
          ) : hasHeroBanner ? (
            <div className="relative h-[36vh] w-full overflow-hidden md:h-[40vh] lg:h-[44vh]">
              <Image
                src={project.heroBannerImage!}
                alt={project.title}
                fill
                priority
                sizes="100vw"
                quality={90}
                className="object-cover"
              />
            </div>
          ) : hasHeroImage ? (
            isPortraitHero ? (
              <div className="flex justify-center bg-black/10 px-6 py-8 md:px-12">
                <div className="relative h-[70vh] w-auto max-w-[420px] overflow-hidden">
                  <Image
                    src={project.heroImage}
                    alt={project.title}
                    fill
                    priority
                    sizes="(max-width: 768px) 80vw, 420px"
                    quality={90}
                    className="object-contain"
                  />
                </div>
              </div>
            ) : (
              <div className="relative h-[36vh] w-full overflow-hidden md:h-[40vh] lg:h-[44vh]">
                <Image
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  priority
                  sizes="100vw"
                  quality={90}
                  className="object-cover"
                />
              </div>
            )
          ) : (
            <div
              className="h-[36vh] w-full md:h-[40vh] lg:h-[44vh]"
              style={{
                background: `radial-gradient(ellipse 80% 60% at 50% 40%, ${project.accentColor}40, transparent 65%), #0D0B0A`,
              }}
            />
          )}
        </div>
      )}

      {/* Title and metadata — kept in normal document flow so the next
          section (videos) follows naturally. The mb-8 produces roughly
          32px of spacing between metadata and the videos below. */}
      <div className={isCompactProject ? "mx-auto mb-8 max-w-[1200px] px-6 pb-2 pt-2 md:px-12" : "mx-auto mb-8 max-w-[1200px] px-6 pb-2 pt-4 md:px-12"}>
        <h1 className="text-center font-display text-[clamp(1.9rem,3vw,3rem)] font-normal text-gallery">
          {project.title}
        </h1>
        <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-wall-label">
          {project.location}, {project.year}
        </p>
      </div>

      {hasVideoEmbeds ? (
        <div className="mx-auto max-w-[1200px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {videoEmbeds.map((embed) => (
              <figure key={embed.url} className="overflow-hidden">
                <div className="aspect-video overflow-hidden border border-hairline bg-black/20">
                  <iframe
                    src={embed.url}
                    title={embed.title ?? project.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
              </figure>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mx-auto max-w-[1200px] px-6 pt-8 md:px-12">
        <div className="max-w-[1100px]">
          <MDXContent source={project.content} components={buildMdxComponents(project)} />
        </div>
      </div>

      {project.externalLinks && project.externalLinks.length > 0 ? (
        <div className="mx-auto max-w-[1200px] px-6 pt-8 md:px-12">
          <div className="flex justify-center">
            <Link
              href={project.externalLinks[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center font-sans text-[1.05rem] text-gallery/90 underline decoration-hairline underline-offset-4 transition-colors hover:text-gallery"
            >
              {project.externalLinks[0].label} ↗
            </Link>
          </div>
        </div>
      ) : null}

      <div className="mx-auto max-w-[1200px] px-6 pt-8 md:px-12">
        <ProjectGallery slug={project.slug} alt={project.title} exclude={galleryExcludeList} />
      </div>

      <div className="mx-auto max-w-[1200px] px-6 pb-16 md:px-12">
        <DocumentationShelf items={project.documentation} accentColor={project.accentColor} />
      </div>

      {/* Editorial previous / next navigation — compact catalogue style */}
      <nav className="border-t border-hairline px-6 py-5">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-2 gap-6 items-start">
            {currentIndex > 0 ? (
              <Link
                href={`/projects/${prev.slug}`}
                className="group flex flex-col items-start text-left transition-colors hover:bg-hairline/10 p-2"
              >
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
                  ← Previous
                </span>
                <span className="font-display mt-2 text-lg text-gallery">{prev.title}</span>
              </Link>
            ) : (
              <Link
                href="/projects"
                className="group flex flex-col items-start text-left transition-colors hover:bg-hairline/10 p-2"
              >
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
                  ← All Projects
                </span>
              </Link>
            )}

            {currentIndex < allProjects.length - 1 ? (
              <Link
                href={`/projects/${next.slug}`}
                className="group flex flex-col items-end text-right transition-colors hover:bg-hairline/10 p-2"
              >
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
                  Next →
                </span>
                <span className="font-display mt-2 text-lg text-gallery">{next.title}</span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </nav>
    </article>
  );
}
