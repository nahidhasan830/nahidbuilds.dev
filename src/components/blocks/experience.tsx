import { FormattedText } from "@/components/formatted-text";
import { Section } from "@/components/ui/section";
import {
  type Experience as ExperienceData,
  experiences,
} from "@/data/experience";
import { formatDuration, formatRange } from "@/lib/dates";
import { cn } from "@/lib/utils";

function ExperiencePhase({ experience }: { experience: ExperienceData }) {
  const isActive = experience.endDate === null;

  return (
    <li
      id={experience.id}
      className="group grid scroll-mt-14 grid-cols-[0.5rem_1fr] gap-x-4 md:grid-cols-[13rem_0.625rem_1fr] md:gap-x-8"
    >
      <div className="col-start-2 row-start-1 pt-8 md:col-start-3 md:pt-10">
        <h3 className="text-2xl font-extrabold tracking-tight decoration-4 underline-offset-8 group-target:underline md:text-3xl">
          {experience.role}
        </h3>
        <p className="mt-1 font-semibold">{experience.company}</p>
        <p className="text-sm text-muted-foreground">
          {experience.location}, {experience.locationType}
        </p>
      </div>

      <div className="col-start-2 row-start-2 mt-2 flex flex-wrap items-center gap-x-3 text-sm md:col-start-1 md:row-span-2 md:row-start-1 md:mt-0 md:block md:pt-10 md:text-right">
        <p className="readout font-semibold">
          {formatRange(experience.startDate, experience.endDate)}
        </p>
        <p className="readout text-muted-foreground">
          {formatDuration(experience.startDate, experience.endDate)}
        </p>
        <p className="flex items-center gap-2 md:mt-2 md:justify-end">
          <span
            aria-hidden="true"
            className={cn(
              "size-2.5",
              isActive ? "bg-signal-green" : "bg-signal-red",
            )}
          />
          {isActive ? "Active" : "Ended"}
        </p>
      </div>

      <div
        aria-hidden="true"
        className="col-start-1 row-span-3 row-start-1 flex flex-col md:col-start-2 md:row-span-2"
      >
        {!isActive && <span className="h-6 bg-signal-amber" />}
        <span className="flex-1 bg-signal-green" />
      </div>

      <div className="col-start-2 row-start-3 pb-12 md:col-start-3 md:row-start-2 md:pb-16">
        <ul className="mt-5 max-w-[70ch] border-t border-border">
          {experience.achievements.map((achievement) => (
            <li
              key={achievement}
              className="border-b border-border py-3 leading-relaxed"
            >
              <FormattedText text={achievement} />
            </li>
          ))}
        </ul>

        <p className="mt-4 max-w-[70ch] text-sm text-muted-foreground">
          {experience.techStack.join(", ")}
        </p>
      </div>
    </li>
  );
}

export function Experience() {
  return (
    <Section id="experience">
      <h2 className="text-4xl font-black tracking-tight md:text-5xl">
        Experience
      </h2>
      <ol className="mt-6">
        {experiences.map((experience) => (
          <ExperiencePhase key={experience.id} experience={experience} />
        ))}
      </ol>
    </Section>
  );
}
