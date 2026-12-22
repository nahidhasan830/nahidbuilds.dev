import { Plus } from "lucide-react";
import Link from "next/link";
import { ContactButton } from "@/components/contact-button";
import { Section } from "@/components/ui/section";
import { missedCallService } from "@/data/services";

export function ServiceQuestions() {
  const { title, items } = missedCallService.questions;

  return (
    <Section id="questions">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
          <h2 className="section-title">{title}</h2>
          <p className="mt-5 max-w-[45ch] text-lg text-muted-foreground">
            I'm Nahid Hasan, a software engineer. I set up every agent and check
            its calls myself.{" "}
            <Link
              href="/"
              className="font-semibold text-foreground underline decoration-2"
            >
              More about me
            </Link>
          </p>
          <ContactButton label="Ask me something else" className="mt-8" />
        </div>

        <div className="space-y-3">
          {items.map((item, index) => (
            <details
              key={item.question}
              open={index === 0}
              className="group rounded-2xl bg-panel"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-5 text-lg font-semibold md:px-6 [&::-webkit-details-marker]:hidden">
                {item.question}
                <Plus
                  aria-hidden="true"
                  className="size-5 shrink-0 transition-transform duration-150 group-open:rotate-45 motion-reduce:transition-none"
                />
              </summary>
              <p className="max-w-[62ch] px-5 pb-6 leading-relaxed text-muted-foreground md:px-6">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
