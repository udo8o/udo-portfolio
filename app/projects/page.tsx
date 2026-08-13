import type { Metadata } from "next";
import { ProjectRoom } from "@/components/project-room";
import { Reveal } from "@/components/reveal";
import { getAllProjects } from "@/lib/projects";
import { DURATION } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "The full body of work — installations, music, workshops, research, and collaborative projects, in the order they matter rather than the order they happened.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div>
      <div className="px-6 pb-2 pt-4 md:px-12">
        <h1 className="font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
          Projects
        </h1>
      </div>

      {/* No filter UI by design — a continuous archive, not a
          database to query. */}
      <div className="flex flex-col gap-[2px] bg-hairline">
        {projects.map((project) => (
          <Reveal key={project.slug} delay={DURATION.short}>
            <ProjectRoom project={project} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
