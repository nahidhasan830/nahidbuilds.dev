import { FormattedText } from "@/components/formatted-text";
import { Section } from "@/components/ui/section";
import {
  type Experience as ExperienceData,
  experiences,
} from "@/data/experience";
import { siteConfig } from "@/data/site";
import { formatDuration, formatRange } from "@/lib/dates";

function MeasuredResults() {
  return (
    <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6">
      {siteConfig.results.map((result) => (
        <div
          key={result.label}
          className="flex flex-col-reverse justify-end border-t pt-3"
        >
          <dt className="mt-1 text-sm text-muted-foreground">{result.label}</dt>
          <dd className="font-heading text-2xl font-bold tracking-tight">
            {result.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Role({ experience }: { experience: ExperienceData }) {
  return (
    <li id={experience.id} className="scroll-mt-20">
      <div className="flex flex-col gap-x-8 gap-y-1 border-b-2 border-foreground pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
            {experience.role}
          </h3>
          <p className="mt-1 font-medium">{experience.company}</p>
          <p className="text-sm text-muted-foreground">
            {experience.location}, {experience.locationType}
          </p>
        </div>
        <p className="text-sm tabular-nums sm:text-right">
          <span className="font-semibold">
            {formatRange(experience.startDate, experience.endDate)}
          </span>
          <span className="ml-3 text-muted-foreground sm:ml-0 sm:block">
            {formatDuration(experience.startDate, experience.endDate)}
          </span>
        </p>
      </div>

      <ul className="divide-y">
        {experience.achievements.map((achievement) => (
          <li key={achievement} className="py-4 leading-relaxed">
            <FormattedText text={achievement} />
          </li>
        ))}
      </ul>

      <p className="border-t pt-4 text-sm text-muted-foreground">
        {experience.techStack.join(", ")}
      </p>
    </li>
  );
}

export function Experience() {
  return (
    <Section id="experience">
      <div className="grid gap-14 lg:grid-cols-[22rem_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="section-title">Experience</h2>
          <MeasuredResults />
        </div>

        <ol className="space-y-16">
          {experiences.map((experience) => (
            <Role key={experience.id} experience={experience} />
          ))}
        </ol>
      </div>
    </Section>
  );
}
