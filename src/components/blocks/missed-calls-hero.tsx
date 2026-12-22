import Link from "next/link";
import { ContactButton } from "@/components/contact-button";
import { CallDemo } from "@/components/demos/call-demo";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { missedCallService } from "@/data/services";

export function MissedCallsHero() {
  return (
    <>
      <section className="on-field pt-28 md:pt-36">
        <div className="page-container text-center">
          <h1 className="mx-auto max-w-[19ch] text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] leading-[0.98] font-bold tracking-[-0.035em]">
            {missedCallService.title}
          </h1>
          <p className="mx-auto mt-6 max-w-[62ch] text-lg leading-relaxed">
            {missedCallService.summary}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ContactButton label="Ask for a demo" />
            <Button size="lg" variant="outline" asChild>
              <Link href="#pricing">See the prices</Link>
            </Button>
          </div>
        </div>
      </section>

      <Section id="sample-calls" className="on-field pt-14 md:pt-14">
        <CallDemo />

        <ul className="mt-14 grid gap-6 border-t-2 border-deep pt-8 text-lg font-medium md:grid-cols-3 md:gap-8">
          {missedCallService.points.map((point) => (
            <li key={point} className="text-pretty">
              {point}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
