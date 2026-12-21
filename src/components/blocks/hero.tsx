import { FileDown } from "lucide-react";
import Link from "next/link";
import { ContactButton } from "@/components/contact-button";
import { AgentDemo } from "@/components/demos/agent-demo";
import { SocialLinks } from "@/components/social-links";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

export function Hero() {
  return (
    <section className="on-field pt-16">
      <div className="page-container grid items-center gap-10 py-10 md:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-20">
        <div>
          <h1 className="page-title">{siteConfig.headline}</h1>

          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed md:text-xl md:leading-relaxed">
            I'm <strong>{siteConfig.name}</strong>, a full-stack software
            engineer. {siteConfig.summary}
          </p>
          <p className="mt-4 max-w-[52ch] leading-relaxed">
            Alongside the job, I run my own e-commerce business on a system I
            built, and I make{" "}
            <Link
              href="/verba"
              className="font-semibold underline decoration-2"
            >
              Verba
            </Link>
            , a free voice dictation app.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ContactButton />
            <Button size="lg" variant="outline" asChild>
              <a href={siteConfig.resumeUrl} download>
                <FileDown data-icon="inline-start" />
                Resume
              </a>
            </Button>
            <SocialLinks />
          </div>
        </div>

        <AgentDemo />
      </div>
    </section>
  );
}
