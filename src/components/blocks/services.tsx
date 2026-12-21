import { Check } from "lucide-react";
import { ContactButton } from "@/components/contact-button";
import { CallDemo } from "@/components/demos/call-demo";
import { Section } from "@/components/ui/section";
import { missedCallService } from "@/data/services";

export function Services() {
  return (
    <Section id="services">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="section-title">{missedCallService.title}</h2>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed">
            {missedCallService.summary}
          </p>
          <ul className="mt-6 max-w-[52ch] space-y-3">
            {missedCallService.points.map((point) => (
              <li key={point} className="flex gap-3">
                <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
                {point}
              </li>
            ))}
          </ul>
          <ContactButton label="Ask for a demo" className="mt-8" />
        </div>

        <CallDemo />
      </div>
    </Section>
  );
}
