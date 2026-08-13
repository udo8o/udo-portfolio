import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXContent } from "@/lib/mdx";
import { WallLabel } from "@/components/wall-label";
import { Quote } from "@/components/quote";
import { Gallery } from "@/components/mdx/gallery";
import { AudioEmbed } from "@/components/mdx/audio-embed";
import { VideoEmbed } from "@/components/mdx/video-embed";
import { ExternalLinks } from "@/components/external-links";
import { DocumentationShelf } from "@/components/documentation-shelf";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { fileExists } from "@/lib/images";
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
      <a className="underline decoration-hairline underline-offset-4 hover:text-gallery" {...props} />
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
  const next = allProjects[(currentIndex + 1) % allProjects.length];
  const hasHeroImage = fileExists(project.heroImage);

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
          exhibition space before reading the wall text. Real image
          the moment project.heroImage exists on disk; otherwise the
          accent-tinted placeholder. */}
      <div className="relative h-[92vh] w-full overflow-hidden">
        {hasHeroImage ? (
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              background: `radial-gradient(ellipse 80% 60% at 50% 40%, ${project.accentColor}40, transparent 65%), #0D0B0A`,
            }}
          />
        )}
      </div>

      <div className="mx-auto max-w-[720px] px-6 py-20 md:px-0">
        <h1 className="font-display text-[clamp(2.25rem,6vw,4rem)] font-normal text-gallery">
          {project.title}
        </h1>
        <WallLabel project={project} className="mt-4" />

        <div className="mt-16">
          <MDXContent source={project.content} components={buildMdxComponents(project)} />
        </div>

        <DocumentationShelf items={project.documentation} accentColor={project.accentColor} />

        <ExternalLinks links={project.externalLinks} />
      </div>

      {/* Leaving one room, here's the doorway to the next. */}
      <Link
        href={`/projects/${next.slug}`}
        className="group flex flex-col items-center gap-3 border-t border-hairline px-6 py-20 text-center transition-colors hover:bg-hairline/20"
      >
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
          Next
        </span>
        <span className="font-display text-3xl text-gallery">{next.title}</span>
      </Link>
    </article>
  );
}
