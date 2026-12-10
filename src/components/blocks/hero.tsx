import { FileDown } from "lucide-react";
import { SignalPlan } from "@/components/blocks/signal-plan";
import { ContactButton } from "@/components/contact-button";
import { SocialLinks } from "@/components/social-links";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";

const [firstName, lastName] = siteConfig.name.split(" ");

function Results({ className }: { className?: string }) {
  return (
    <div className={className}>
      <h2 className="border-b border-foreground pb-2 font-bold">
        Measured results
      </h2>
      <dl>
        {siteConfig.results.map((result) => (
          <div
            key={result.label}
            className="flex items-baseline gap-2 border-b border-border py-2.5"
          >
            <dt className="text-sm text-muted-foreground">{result.label}</dt>
            <span
              aria-hidden="true"
              className="flex-1 border-b border-dotted border-foreground/40"
            />
            <dd className="readout font-semibold whitespace-nowrap">
              {result.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Hero() {
  return (
    <div className="pt-14">
      <section className="page-container grid gap-x-12 py-8 md:grid-cols-[1fr_19rem] md:py-10 lg:grid-cols-[1fr_22rem] lg:gap-x-16 lg:py-12">
        <h1 className="text-[clamp(4rem,18vw,6rem)] leading-[0.9] font-black tracking-[-0.03em] md:col-span-2 lg:col-span-1">
          <span className="block md:inline">{firstName}</span> {lastName}
        </h1>

        <div className="mt-5">
          <p className="text-xl font-semibold md:text-2xl">
            {siteConfig.title}
          </p>
          <p className="mt-3 max-w-[60ch] leading-relaxed text-muted-foreground">
            {siteConfig.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button size="lg" className="h-11 px-5 text-base" asChild>
              <a href={siteConfig.resumeUrl} download>
                <FileDown data-icon="inline-start" />
                Resume
              </a>
            </Button>
            <ContactButton variant="outline" />
            <SocialLinks />
          </div>
        </div>

        <Results className="mt-5 hidden self-end md:block lg:col-start-2 lg:row-span-2 lg:row-start-1" />
      </section>

      <SignalPlan />

      <div className="page-container py-8 md:hidden">
        <Results />
      </div>
    </div>
  );
}
