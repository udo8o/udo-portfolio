import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { ResponsiveImage } from "@/components/responsive-image";
import { WallLabel } from "@/components/wall-label";
import { DURATION } from "@/lib/motion";
import { getResponsiveImageSourceSet } from "@/lib/images";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: "About",
  description:
    "UDO is a multidisciplinary artist and creative technologist working across installation, music, and performance — a practice built on the belief that technology should disappear into feeling.",
};

export default function AboutPage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ugochukwu David Ogbuehi",
    alternateName: "UDO",
    jobTitle: "Creative Technologist, Immersive Arts Producer, Curator",
    url: "https://udo8o.com",
    address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "University of Westminster" },
      { "@type": "CollegeOrUniversity", name: "Robert Gordon University" },
      { "@type": "CollegeOrUniversity", name: "Babcock University" },
    ],
    memberOf: { "@type": "Organization", name: "TCMO (The Collective Members Only)" },
    sameAs: siteConfig.socials.map((s) => s.url),
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="aspect-[4/5] md:aspect-auto md:min-h-[80vh]">
          <div className="relative h-full w-full" style={{
            background: "radial-gradient(ellipse 70% 60% at 40% 25%, rgba(140,110,90,0.22), transparent 60%), #0D0B0A",
          }}>
            <ResponsiveImage
              src="/images/about/aboutphoto.png"
              alt="UDO portrait"
              sizes="(max-width: 768px) 80vw, 420px"
              sourceSet={getResponsiveImageSourceSet([
                "/images/about/aboutphoto-640.webp",
              ])}
              className="object-cover object-top"
            />
          </div>
        </div>

        <Reveal
          delay={DURATION.short}
          className="flex flex-col justify-center gap-6 px-6 py-16 md:px-16"
        >
          <h1 className="font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
            About
          </h1>

          <p className="max-w-[46ch] font-sans text-[1.1rem] leading-[1.7] text-gallery">
            UDO is a multidisciplinary artist and creative technologist
            working across installation, music, and performance — usually
            more than one of them inside the same piece.{" "}
            <em className="font-display not-italic">Fear &amp; Faith II</em>{" "}
            uses four-wall projection and a bass-driven soundscape to put a
            personal story of recovery into a room you can stand inside;{" "}
            <em className="font-display not-italic">Infinite Realms</em>{" "}
            hands the same instincts to a room full of people in Nigeria
            and asks what they build with them.
          </p>

          <p className="max-w-[46ch] font-sans text-[1.1rem] leading-[1.7] text-gallery/90">
            Technology, light, code, sound, and space are materials here,
            not the subject — the same discipline that shaped years in
            computer science and digital marketing before an MA in Art
            and Emerging Technologies at the University of Westminster
            gave it a name. Music sits underneath all of it, less a
            separate practice than the thing that taught timing and
            restraint. The work asks people to stand inside it rather
            than observe it from outside, because presence changes what
            a room can do.
          </p>

        </Reveal>
      </div>

      <Reveal
        delay={DURATION.short}
        className="border-t border-hairline px-6 py-16 md:px-16"
      >
        <div className="mx-auto flex max-w-[680px] flex-col gap-4">
          <WallLabel className="mb-2">Press</WallLabel>
          {siteConfig.press.map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[1.05rem] text-gallery/90 underline decoration-hairline underline-offset-4 transition-colors hover:text-gallery"
            >
              {item.label} ↗
            </a>
          ))}
        </div>
      </Reveal>
    </article>
  );
}
