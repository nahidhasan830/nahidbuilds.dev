import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { missedCallService } from "@/data/services";

export function Services() {
  const { name, rows } = missedCallService.preview;

  return (
    <Section id="services" className="on-field md:py-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="section-title">Services</h2>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed md:text-xl md:leading-relaxed">
            I also solve real problems for businesses. I take one that costs
            them money, build the fix and keep it running. They try it before
            they pay.
          </p>
          <Button size="lg" className="mt-8" asChild>
            <Link href={missedCallService.href}>
              See how it works
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>

        <article className="border-t-2 border-deep pt-5">
          <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
            {name}
          </h3>
          <dl className="mt-3 divide-y">
            {rows.map((row) => (
              <div
                key={row.label}
                className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-6"
              >
                <dt className="font-semibold">{row.label}</dt>
                <dd className="text-pretty">{row.text}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>
    </Section>
  );
}
