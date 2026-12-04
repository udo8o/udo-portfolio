import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "The full body of work — installations, music, workshops, research, and collaborative projects, in the order they matter rather than the order they happened.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div>
      {/* The Projects page uses the existing nav as the page label.
          This heading was duplicating the navigation and is intentionally removed. */}

      {/* Image-led catalogue grid — two columns on larger screens, one
          on mobile. No filter UI by design: a continuous archive, not
          a database to query. Scales to any number of projects,
          unlike a single stacked column. */}
      <div className="grid grid-cols-1 gap-x-8 gap-y-16 px-6 py-16 sm:grid-cols-2 md:px-12">
        {projects.map((project, index) => (
          <Reveal key={project.slug}>
            <ProjectCard project={project} priority={index === 0} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
