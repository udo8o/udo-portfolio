import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { PhilosophyInterstitial } from "@/components/philosophy-interstitial";
import { WallLabel } from "@/components/wall-label";
import { Quote } from "@/components/quote";
import { DURATION } from "@/lib/motion";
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
        <div
          className="aspect-[4/5] md:aspect-auto md:min-h-[80vh]"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 40% 25%, rgba(140,110,90,0.22), transparent 60%), #0D0B0A",
          }}
        />
        <Reveal
          delay={DURATION.short}
          className="flex flex-col justify-center px-6 py-16 md:px-16"
        >
          <h1 className="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
            About
          </h1>
          <p className="max-w-[46ch] font-sans text-[1.15rem] leading-[1.7] text-gallery">
            UDO is a multidisciplinary artist and creative technologist
            working across installation, music, and performance — usually
            more than one of them inside the same piece. The practice
            doesn&rsquo;t organise itself by medium.{" "}
            <em className="font-display not-italic">
              Fear &amp; Faith II
            </em>{" "}
            uses four-wall projection and a bass-driven soundscape to put a
            personal story of recovery into a room you can stand inside;{" "}
            <em className="font-display not-italic">Infinite Realms</em>{" "}
            hands the same instincts to a room full of people in Nigeria
            and asks what they build with them. Different outputs, one
            question underneath: what happens when technology stops asking
            to be noticed, and starts making room for feeling instead.
          </p>
        </Reveal>
      </div>

      <Reveal delay={DURATION.short} className="px-6 py-24 md:px-16">
        <div className="mx-auto grid max-w-[1000px] gap-16 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl text-gallery">
              Why technology
            </h2>
            <p className="mt-4 font-sans text-[1.05rem] leading-[1.7] text-gallery/90">
              It entered the practice first as a day job, not a calling — a
              computer science background, then years in digital
              marketing, using the same tools now inside the
              installations: code, systems, an audience&rsquo;s attention
              as something to be designed for. What changed was the
              intention behind them. Marketing asks technology to hold
              attention. Art asks it to release it — to get out of the way
              long enough for someone to feel something they weren&rsquo;t
              expecting to feel.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-gallery">
              Why music
            </h2>
            <p className="mt-4 font-sans text-[1.05rem] leading-[1.7] text-gallery/90">
              Music arrived alongside that shift and stayed as the
              throughline everything else moves around — not a separate
              practice, but the discipline that taught timing, restraint,
              and the difference between a piece that&rsquo;s finished and
              one that&rsquo;s merely full. An MA in Art and Emerging
              Technologies at the University of Westminster eventually
              gave the rest of it a name. The shape of the work existed
              before the vocabulary did.
            </p>
          </div>
          <div className="md:col-span-2">
            <h2 className="font-display text-2xl text-gallery">
              Why immersive
            </h2>
            <p className="mt-4 max-w-[68ch] font-sans text-[1.05rem] leading-[1.7] text-gallery/90">
              Why ask someone to stand inside a piece, rather than watch
              it from outside? Because a work the audience only observes
              is still, underneath, a demonstration. A work they stand
              inside asks something different of them — presence, not
              observation. That distinction is the actual subject of the
              practice, technology or no technology: what a room does to
              the people who agree to be in it together.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={DURATION.short}>
        <PhilosophyInterstitial>
          Technology, light, code, sound, and space are materials, not the
          subject. The subject is always what a person feels in the room
          before they&rsquo;ve worked out how it was made.
        </PhilosophyInterstitial>
      </Reveal>

      <Reveal delay={DURATION.short} className="px-6 pb-24 md:px-16">
        <p className="mx-auto max-w-[68ch] font-sans text-[1.05rem] leading-[1.7] text-gallery/90">
          Much of this happens inside{" "}
          <span className="font-display not-italic">TCMO</span>, a
          London-based collective producing and curating for institutions
          including the Southbank Centre and the Lewisham Borough of
          Culture. TCMO&rsquo;s projects appear throughout the{" "}
          <a href="/projects" className="underline decoration-hairline underline-offset-4 hover:text-gallery">
            Projects
          </a>{" "}
          section here, each one credited with UDO&rsquo;s specific role
          rather than folded into a single undifferentiated output — the
          practice is collaborative often, but never anonymous.
        </p>
      </Reveal>

      <Reveal delay={DURATION.short} className="px-6 pb-24 md:px-16">
        <div className="mx-auto flex max-w-[680px] flex-col gap-4 border-t border-hairline pt-10">
          <WallLabel>MA, Art and Emerging Technologies — University of Westminster</WallLabel>
          <WallLabel>
            With TCMO — production and curation for Lewisham Borough of
            Culture, and Works in Progress: See Me Now (2025) — ideation
            and planning for the Southbank Centre&rsquo;s Meltdown Festival
          </WallLabel>
          <WallLabel>
            Nominated, Best Sound — Fringe Theatre Awards, for audio work
            on Far Away at Ambika P3
          </WallLabel>
          <WallLabel>
            Partners &amp; presenters — Creative Arts and Visual Imagery
            Centre, the Embassy of Spain, Deaf Rave, Kinda Studios
          </WallLabel>
          <WallLabel>
            Coverage — The Guardian Nigeria, BusinessDay Nigeria, Culture
            Custodian
          </WallLabel>
        </div>
      </Reveal>

      <Reveal delay={DURATION.short} className="px-6 pb-24 md:px-16">
        <div className="mx-auto max-w-[680px]">
          <Quote attribution="Dr Lucy Soutter, University of Westminster">
            An accomplished piece, blending music, film, and creative
            technologies to create a hybrid experience with genuine added
            value.
          </Quote>
        </div>
      </Reveal>

      <Reveal
        delay={DURATION.short}
        className="border-t border-hairline px-6 py-16 text-center md:px-16"
      >
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
          The full CV — education, exhibitions, press, and production
          credits — is available as a PDF.
        </p>
        <a
          href="/cv.pdf"
          download
          className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.14em] text-gallery underline decoration-hairline underline-offset-8 transition-colors hover:text-ember-text"
        >
          Download CV
        </a>
      </Reveal>
    </article>
  );
}
