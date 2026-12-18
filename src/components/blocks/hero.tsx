import { FileDown } from "lucide-react";
import Link from "next/link";
import { SignalPlan } from "@/components/blocks/signal-plan";
import { ContactButton } from "@/components/contact-button";
import { ParameterTable } from "@/components/parameter-table";
import { SocialLinks } from "@/components/social-links";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

const [firstName, lastName] = siteConfig.name.split(" ");
const [service] = services;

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
          <p className="mt-3 max-w-[60ch] leading-relaxed">
            Alongside the job, I run{" "}
            <Link
              href={service.href}
              className="font-semibold underline underline-offset-4"
            >
              {service.name}
            </Link>
            : I build a working assistant on your business before you pay a
            cent. It answers every enquiry in seconds, even at 2&nbsp;a.m., and
            sets up the meeting so your team can close the deal.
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

        <ParameterTable
          heading="Measured results"
          parameters={siteConfig.results}
          className="mt-5 hidden self-end md:block lg:col-start-2 lg:row-span-2 lg:row-start-1"
        />
      </section>

      <SignalPlan />

      <div className="page-container py-8 md:hidden">
        <ParameterTable
          heading="Measured results"
          parameters={siteConfig.results}
        />
      </div>
    </div>
  );
}
