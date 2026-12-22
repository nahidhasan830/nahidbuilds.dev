import { Section } from "@/components/ui/section";
import { missedCallService } from "@/data/services";

export function ServiceSteps() {
  const { title, intro, items } = missedCallService.steps;

  return (
    <Section id="how-it-works">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
          <h2 className="section-title max-w-[14ch]">{title}</h2>
          <p className="mt-5 max-w-[45ch] text-lg text-muted-foreground">
            {intro}
          </p>
        </div>

        <ol>
          {items.map((step, index) => (
            <li
              key={step.title}
              className="relative flex gap-5 pb-12 last:pb-0 md:gap-8 [&:last-child>.step-line]:hidden"
            >
              <span
                aria-hidden="true"
                className="step-line absolute top-14 bottom-0 left-7 w-0.5 -translate-x-1/2 bg-field"
              />
              <span
                aria-hidden="true"
                className="grid size-14 shrink-0 place-items-center rounded-full bg-field font-heading text-2xl font-bold text-deep"
              >
                {index + 1}
              </span>
              <div className="pt-3">
                <h3 className="text-2xl leading-tight font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
