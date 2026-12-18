import { ExternalLink as ExternalLinkIcon } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { FormattedText } from "@/components/formatted-text";
import { GithubIcon } from "@/components/icons/github";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { type Project, projects } from "@/data/projects";
import { formatDuration, formatRange } from "@/lib/dates";
import { cn } from "@/lib/utils";

const linkButtonClassName =
  "h-11 bg-sheet px-5 text-base text-ink hover:bg-sheet/85";

function ProjectLinks({ project }: { project: Project }) {
  if (!project.githubUrl && !project.liveUrl) return null;

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {project.githubUrl && (
        <Button className={linkButtonClassName} asChild>
          <ExternalLink href={project.githubUrl}>
            <GithubIcon data-icon="inline-start" />
            Source on GitHub
          </ExternalLink>
        </Button>
      )}
      {project.liveUrl && (
        <Button className={linkButtonClassName} asChild>
          <ExternalLink href={project.liveUrl}>
            <ExternalLinkIcon data-icon="inline-start" />
            Live site
          </ExternalLink>
        </Button>
      )}
    </div>
  );
}

function ProjectPhase({ project }: { project: Project }) {
  return (
    <li
      id={project.id}
      className="group grid scroll-mt-14 gap-x-8 border-t border-sheet pt-8 md:grid-cols-[13rem_1fr]"
    >
      <h3
        className={cn(
          "font-extrabold tracking-tight decoration-4 underline-offset-8 group-target:underline md:col-start-2",
          project.highlights ? "text-2xl md:text-3xl" : "text-xl",
        )}
      >
        {project.name}
      </h3>

      <div className="mt-2 flex flex-wrap gap-x-3 text-sm md:col-start-1 md:row-span-2 md:row-start-1 md:mt-0 md:block md:text-right">
        <p className="readout font-semibold">
          {formatRange(project.startDate, project.endDate)}
        </p>
        <p className="readout">
          {formatDuration(project.startDate, project.endDate)}
        </p>
        <p className="md:mt-2">
          {project.role}, {project.endDate ? "ended" : "active"}
        </p>
      </div>

      <div className="mt-3 md:col-start-2 md:mt-2">
        <p className="max-w-[65ch]">{project.description}</p>

        {project.highlights && (
          <ul className="mt-5 max-w-[70ch] border-t border-sheet/40">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="border-b border-sheet/40 py-3 leading-relaxed"
              >
                <FormattedText text={highlight} />
              </li>
            ))}
          </ul>
        )}

        <p className="mt-4 max-w-[70ch] text-sm">
          {project.techStack.join(", ")}
        </p>

        <ProjectLinks project={project} />
      </div>
    </li>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      className="bg-signal-green text-sheet [--ring:var(--sheet)]"
    >
      <h2 className="text-4xl font-black tracking-tight md:text-5xl">
        Projects
      </h2>
      <p className="mt-3 max-w-[60ch] text-lg">
        The AI-native system my own e-commerce business runs on every day, and
        two smaller builds.
      </p>

      <ul className="mt-10 space-y-10">
        {projects.map((project) => (
          <ProjectPhase key={project.id} project={project} />
        ))}
      </ul>
    </Section>
  );
}
