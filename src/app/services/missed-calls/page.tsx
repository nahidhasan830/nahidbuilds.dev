import type { Metadata } from "next";
import { MissedCallsHero } from "@/components/blocks/missed-calls-hero";
import { Pricing } from "@/components/blocks/pricing";
import { ServiceQuestions } from "@/components/blocks/service-questions";
import { ServiceSteps } from "@/components/blocks/service-steps";

export const metadata: Metadata = {
  title: "Missed calls answered for HVAC companies | Nahid Hasan",
  description:
    "An AI phone agent that answers the calls your heating and cooling company misses, takes the job details, books visits and flags the urgent ones. Free for 7 days, then from $249 a month.",
};

export default function MissedCallsPage() {
  return (
    <main>
      <MissedCallsHero />
      <ServiceSteps />
      <Pricing />
      <ServiceQuestions />
    </main>
  );
}
