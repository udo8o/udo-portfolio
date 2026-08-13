import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);

  const fraunces = await readFile(
    join(process.cwd(), "node_modules/@fontsource/fraunces/files/fraunces-latin-400-normal.woff")
  );
  const plexMono = await readFile(
    join(process.cwd(), "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff")
  );

  const accent = project?.accentColor ?? "#9C3B2E";
  const label = project
    ? [project.medium, project.location, project.year].filter(Boolean).join("  —  ")
    : "";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "80px",
          backgroundImage: `radial-gradient(ellipse 70% 60% at 65% 25%, ${accent}40, transparent 60%)`,
          backgroundColor: "#0D0B0A",
        }}
      >
        <div style={{ fontFamily: "Fraunces", fontSize: 76, color: "#F3EEE7", display: "flex", lineHeight: 1 }}>
          {project?.title ?? "UDO"}
        </div>
        <div
          style={{
            fontFamily: "IBM Plex Mono",
            fontSize: 20,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#8C877E",
            marginTop: 24,
          }}
        >
          {label}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: fraunces, style: "normal", weight: 400 },
        { name: "IBM Plex Mono", data: plexMono, style: "normal", weight: 500 },
      ],
    }
  );
}
