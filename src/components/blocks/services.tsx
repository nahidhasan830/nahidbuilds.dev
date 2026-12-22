import { Pricing } from "@/components/blocks/pricing";
import { ContactButton } from "@/components/contact-button";
import { CallDemo } from "@/components/demos/call-demo";
import { Section } from "@/components/ui/section";
import { missedCallService } from "@/data/services";

export function Services() {
  return (
    <Section id="services" className="on-field">
      <div className="text-center">
        <h2 className="mx-auto max-w-[19ch] text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] leading-[0.98] font-bold tracking-[-0.035em]">
          {missedCallService.title}
        </h2>
        <p className="mx-auto mt-6 max-w-[62ch] text-lg leading-relaxed">
          {missedCallService.summary}
        </p>
      </div>

      <div className="mt-14">
        <CallDemo />
      </div>

      <ul className="mt-14 grid gap-6 border-t-2 border-deep pt-8 text-lg font-medium md:grid-cols-3 md:gap-8">
        {missedCallService.points.map((point) => (
          <li key={point} className="text-pretty">
            {point}
          </li>
        ))}
      </ul>

      <Pricing />

      <div className="mt-14 text-center">
        <ContactButton label="Ask for a demo" />
      </div>
    </Section>
  );
}
