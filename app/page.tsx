import Link from "next/link";
import { Hero } from "@/components/hero";
import { ProjectPanel } from "@/components/project-panel";
import { PhilosophyInterstitial } from "@/components/philosophy-interstitial";
import { CredibilityLine } from "@/components/credibility-line";
import { Reveal } from "@/components/reveal";
import { getAllProjects } from "@/lib/projects";
import { siteConfig } from "@/site.config";
import { DURATION } from "@/lib/motion";

export default function HomePage() {
  const projects = getAllProjects();

  const featured =
    projects.find((p) => p.slug === siteConfig.featuredProjectSlug) ??
    projects[0];

  // Featured project (the hero) plus two Selected Projects below it —
  // three featured projects total, per the agreed homepage count.
  const selected = projects
    .filter((p) => p.slug !== featured.slug)
    .slice(0, 2);

  return (
    <>
      <Hero project={featured} />

      {/* Generous top padding — this is the first "exhibition room"
          after the hero, and should feel like a deliberate pause, not
          a continuation of the hero's own rhythm. */}
      <Reveal delay={DURATION.short} className="px-6 pb-32 pt-48 md:px-12">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-[2px] bg-hairline md:grid-cols-2">
          {selected.map((project) => (
            <ProjectPanel key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/projects"
            className="font-mono text-xs uppercase tracking-[0.14em] text-wall-label underline decoration-hairline underline-offset-8 transition-colors hover:text-gallery"
          >
            View All Projects →
          </Link>
        </div>
      </Reveal>

      <Reveal delay={DURATION.short} className="py-16">
        <PhilosophyInterstitial>
          Some things are felt before they&rsquo;re understood.
        </PhilosophyInterstitial>
      </Reveal>

      <Reveal delay={DURATION.short} className="pb-16">
        <CredibilityLine text={siteConfig.credibilityLine} />
      </Reveal>
    </>
  );
}
