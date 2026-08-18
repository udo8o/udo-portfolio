import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { SocialIcons } from "@/components/social-icons";
import { siteConfig } from "@/site.config";
import { DURATION } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with UDO for commissions, collaborations, press, and exhibition enquiries.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-6 py-24 md:px-16">
      <div className="mx-auto w-full max-w-[680px]">
        <Reveal delay={DURATION.short}>
          <div className="flex flex-col items-center text-center">
            <h1 className="font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
              Get in touch
            </h1>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="mt-4 block font-display text-[clamp(1.75rem,5vw,3rem)] font-normal text-gallery underline decoration-hairline underline-offset-8 transition-colors hover:text-ember-text"
            >
              {siteConfig.contactEmail}
            </a>
            <div className="mt-8">
              <SocialIcons socials={siteConfig.socials} />
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
