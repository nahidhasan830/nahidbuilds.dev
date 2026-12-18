import { addMonths, eachYearOfInterval, format, startOfYear } from "date-fns";
import type { CSSProperties } from "react";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import {
  endOfPhase,
  formatDuration,
  formatRange,
  parseMonth,
} from "@/lib/dates";

type Phase = {
  id: string;
  name: string;
  startMonth: string;
  endMonth: string | null;
};

const phases: Phase[] = [
  ...experiences.map((experience) => ({
    id: experience.id,
    name: experience.company,
    startMonth: experience.startDate,
    endMonth: experience.endDate,
  })),
  ...services.map((service) => ({
    id: service.id,
    name: service.name,
    startMonth: service.startDate,
    endMonth: service.endDate,
  })),
  ...projects.map((project) => ({
    id: project.id,
    name: project.name,
    startMonth: project.startDate,
    endMonth: project.endDate,
  })),
].sort((a, b) => a.startMonth.localeCompare(b.startMonth));

const legend = [
  { label: "Active", swatch: "h-3 bg-signal-green" },
  { label: "Change", swatch: "h-3 bg-signal-amber" },
  { label: "Ended", swatch: "h-0.5 bg-signal-red" },
];

function toPercent(ratio: number) {
  return `${(ratio * 100).toFixed(3)}%`;
}

export function SignalPlan() {
  const now = new Date();
  const firstStart = Math.min(
    ...phases.map((phase) => parseMonth(phase.startMonth).getTime()),
  );
  const axisStart = startOfYear(firstStart);
  const axisEnd = addMonths(now, 8);
  const axisSpan = axisEnd.getTime() - axisStart.getTime();
  const years = eachYearOfInterval({ start: axisStart, end: axisEnd });

  const positionOf = (date: Date) =>
    (date.getTime() - axisStart.getTime()) / axisSpan;
  const nowPosition = positionOf(now);
  const changeWidth = positionOf(addMonths(axisStart, 1));

  return (
    <section
      aria-labelledby="signal-plan-title"
      className="border-y border-foreground"
    >
      <div className="page-container py-8 md:py-10">
        <h2 id="signal-plan-title" className="sr-only">
          Career timeline
        </h2>

        <div
          className="signal-plan relative overflow-x-clip pb-8 [--label-column:0rem] md:[--label-column:17rem]"
          style={{ "--now": nowPosition } as CSSProperties}
        >
          <div
            aria-hidden="true"
            className="relative ml-(--label-column) h-6 border-b border-foreground"
          >
            {years.map((year) => (
              <span
                key={year.getFullYear()}
                className="readout absolute bottom-0 border-l border-foreground pb-1 pl-1.5 text-xs leading-none"
                style={{ left: toPercent(positionOf(year)) }}
              >
                {format(year, "yyyy")}
              </span>
            ))}
          </div>

          <ol>
            {phases.map((phase) => {
              const start = positionOf(parseMonth(phase.startMonth));
              const end = positionOf(endOfPhase(phase.endMonth, now));
              const range = formatRange(phase.startMonth, phase.endMonth);
              const duration = formatDuration(phase.startMonth, phase.endMonth);

              return (
                <li
                  key={phase.id}
                  className="signal-plan-phase border-b border-border pt-3 md:grid md:grid-cols-[var(--label-column)_1fr] md:items-center md:pt-0"
                >
                  <div className="md:pr-6">
                    <p className="text-sm leading-tight font-bold">
                      {phase.name}
                    </p>
                    <p className="readout mt-0.5 text-xs text-muted-foreground">
                      {range}
                    </p>
                  </div>

                  <div className="signal-plan-track relative h-10 md:h-12">
                    <a
                      href={`/#${phase.id}`}
                      aria-label={`${phase.name}, ${range}, ${duration}`}
                      className="signal-plan-run @container absolute inset-y-2 flex items-center bg-signal-green text-sheet transition-[filter] duration-150 hover:brightness-90 focus-visible:brightness-90"
                      style={{
                        left: toPercent(start),
                        width: toPercent(end - start),
                      }}
                    >
                      <span className="readout hidden px-3 text-xs font-semibold whitespace-nowrap @[6rem]:block">
                        {duration}
                      </span>
                    </a>
                    {phase.endMonth && (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-2 bg-signal-amber"
                          style={{
                            left: toPercent(end),
                            width: toPercent(changeWidth),
                          }}
                        />
                        <span
                          aria-hidden="true"
                          className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-signal-red"
                          style={{
                            left: toPercent(end + changeWidth),
                            width: toPercent(nowPosition - end - changeWidth),
                          }}
                        />
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 left-(--label-column)"
          >
            <div className="signal-plan-cursor absolute inset-y-0 w-0.5 bg-foreground">
              <span className="readout absolute right-0 bottom-0 flex h-6 items-center gap-1.5 bg-foreground px-2 text-xs font-semibold whitespace-nowrap text-background">
                <span className="signal-plan-lamp size-1.5 bg-signal-amber" />
                Now, {format(now, "MMM yyyy")}
              </span>
            </div>
          </div>
        </div>

        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground md:ml-68">
          {legend.map((item) => (
            <li key={item.label} className="flex items-center gap-2">
              <span aria-hidden="true" className={`w-5 ${item.swatch}`} />
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
