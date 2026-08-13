import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/site.config";
import { DURATION } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with UDO for commissions, collaborations, press, and exhibition enquiries.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-[80vh] flex-col justify-center px-6 py-24 md:px-16">
      <div className="mx-auto w-full max-w-[680px]">
        <Reveal delay={DURATION.short}>
          <h1 className="font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
            Get in touch
          </h1>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="mt-4 block font-display text-[clamp(1.75rem,5vw,3rem)] font-normal text-gallery underline decoration-hairline underline-offset-8 transition-colors hover:text-ember-text"
          >
            {siteConfig.contactEmail}
          </a>
        </Reveal>

        <Reveal delay={DURATION.short} className="mt-8 flex gap-6">
          {siteConfig.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-[0.14em] text-wall-label transition-colors hover:text-gallery"
            >
              {social.label}
            </a>
          ))}
        </Reveal>

        <Reveal delay={DURATION.short} className="mt-20 border-t border-hairline pt-12">
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.14em] text-wall-label">
            Or send a message directly
          </p>
          <ContactForm />
        </Reveal>
      </div>
    </div>
  );
}
