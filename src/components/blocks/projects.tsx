import { ExternalLink as ExternalLinkIcon } from "lucide-react";
import type { ReactNode } from "react";
import { DeliveryMap } from "@/components/demos/delivery-map";
import { LiveAnswer } from "@/components/demos/live-answer";
import { OrderFormDemo } from "@/components/demos/order-form-demo";
import { ExternalLink } from "@/components/external-link";
import { FormattedText } from "@/components/formatted-text";
import { GithubIcon } from "@/components/icons/github";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { type Project, type ProjectHighlight, projects } from "@/data/projects";
import { formatRange } from "@/lib/dates";

const [mainProject, ...otherProjects] = projects;

const demos: Record<ProjectHighlight["id"], ReactNode> = {
  checkout: <OrderFormDemo />,
  couriers: <DeliveryMap />,
  answers: <LiveAnswer />,
};

function ProjectMeta({ project }: { project: Project }) {
  return (
    <p className="text-sm text-muted-foreground tabular-nums">
      {project.role}, {formatRange(project.startDate, project.endDate)}
    </p>
  );
}

function MainProject({ project }: { project: Project }) {
  return (
    <article id={project.id} className="scroll-mt-20">
      <div className="on-deep grid gap-10 rounded-3xl p-6 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:p-14">
        <div>
          <h3 className="text-3xl leading-tight font-bold tracking-tight md:text-5xl">
            {project.name}
          </h3>
          <p className="mt-4 max-w-[58ch] text-lg leading-relaxed">
            {project.description}
          </p>
          <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">
            <FormattedText text={project.agent ?? ""} />
          </p>
        </div>

        <div className="flex flex-col justify-between gap-8">
          <dl className="grid grid-cols-2 gap-6 lg:grid-cols-1">
            {project.figures?.map((figure) => (
              <div key={figure.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-muted-foreground">{figure.label}</dt>
                <dd className="font-heading text-4xl font-bold tracking-tight text-field md:text-6xl">
                  {figure.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="space-y-1">
            <ProjectMeta project={project} />
            <p className="text-sm text-muted-foreground">
              {project.techStack.join(", ")}
            </p>
          </div>
        </div>
      </div>

      <ul className="-mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-x-4 lg:gap-y-0 lg:overflow-visible lg:p-0">
        {project.highlights?.map((highlight) => (
          <li
            key={highlight.id}
            className="flex w-[86%] shrink-0 snap-start flex-col rounded-3xl bg-panel p-2 sm:w-[24rem] lg:row-span-2 lg:grid lg:w-auto lg:grid-rows-subgrid"
          >
            {demos[highlight.id]}
            <div className="p-4 pb-5">
              <h4 className="font-heading text-xl font-bold tracking-tight">
                {highlight.title}
              </h4>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                <FormattedText text={highlight.text} />
              </p>
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}

function OtherProject({ project }: { project: Project }) {
  return (
    <li
      id={project.id}
      className="flex scroll-mt-20 flex-col items-start border-t-2 border-foreground pt-6"
    >
      <h3 className="text-2xl font-bold tracking-tight">{project.name}</h3>
      <ProjectMeta project={project} />
      <p className="mt-4 max-w-[58ch] leading-relaxed">{project.description}</p>
      <p className="mt-3 text-sm text-muted-foreground">
        {project.techStack.join(", ")}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.githubUrl && (
          <Button size="lg" variant="outline" asChild>
            <ExternalLink href={project.githubUrl}>
              <GithubIcon data-icon="inline-start" />
              Source on GitHub
            </ExternalLink>
          </Button>
        )}
        {project.liveUrl && (
          <Button size="lg" variant="outline" asChild>
            <ExternalLink href={project.liveUrl}>
              <ExternalLinkIcon data-icon="inline-start" />
              Live site
            </ExternalLink>
          </Button>
        )}
      </div>
    </li>
  );
}

export function Projects() {
  return (
    <Section id="projects">
      <h2 className="section-title">Projects</h2>
      <p className="mt-4 max-w-[55ch] text-lg text-muted-foreground">
        The AI-native system my own e-commerce business runs on every day, and
        two smaller builds.
      </p>

      <div className="mt-10 md:mt-14">
        <MainProject project={mainProject} />
      </div>

      <ul className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-2 lg:gap-16">
        {otherProjects.map((project) => (
          <OtherProject key={project.id} project={project} />
        ))}
      </ul>
    </Section>
  );
}
