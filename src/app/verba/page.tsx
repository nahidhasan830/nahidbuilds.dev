import { Download as DownloadIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ExternalLink } from "@/components/external-link";
import { FormattedText } from "@/components/formatted-text";
import { ParameterTable } from "@/components/parameter-table";
import { Button } from "@/components/ui/button";
import {
  type Download,
  type Sample,
  type SamplePhase,
  verba,
} from "@/data/verba";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Verba | Talk. It types.",
  description:
    "Free voice dictation for Mac, Windows and Android. Hold a key, speak, let go: your words land wherever you are typing, about a second later. Built by Nahid Hasan.",
};

const railColor: Record<SamplePhase, string> = {
  you: "bg-foreground",
  verba: "bg-signal-green",
};

const availableDownloads = verba.downloads.filter(
  (download) => download.href !== undefined,
);

function SheetSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid scroll-mt-14 gap-x-8 border-t border-foreground py-10 first:border-t-0 md:grid-cols-[13rem_1fr] md:py-14"
    >
      <h2
        id={`${id}-title`}
        className="text-2xl font-extrabold tracking-tight md:text-3xl"
      >
        {title}
      </h2>
      <div className="mt-5 md:mt-0">{children}</div>
    </section>
  );
}

function RuledList({ items }: { items: readonly string[] }) {
  return (
    <ul className="max-w-[70ch] border-t border-border">
      {items.map((item) => (
        <li key={item} className="border-b border-border py-3 leading-relaxed">
          <FormattedText text={item} />
        </li>
      ))}
    </ul>
  );
}

function DictationSample({
  sample,
  className,
}: {
  sample: Sample;
  className?: string;
}) {
  return (
    <figure className={cn("border-t-2 border-foreground", className)}>
      <figcaption className="flex items-baseline justify-between gap-4 border-b border-border py-2.5">
        <span className="font-bold">{sample.title}</span>
        <span className="text-sm text-muted-foreground">{sample.note}</span>
      </figcaption>
      <ol className="sample-sweep">
        {sample.lines.map((line) => (
          <li
            key={line.time}
            className="grid grid-cols-[3.25rem_0.375rem_1fr] gap-x-3"
          >
            <span className="readout pt-3 text-xs text-muted-foreground">
              {line.time}
            </span>
            <span aria-hidden="true" className={railColor[line.phase]} />
            <div className="border-b border-border py-2.5 leading-snug">
              <p className="text-sm font-bold">{line.speaker}</p>
              {line.text?.map((paragraph) => (
                <p key={paragraph} className="mt-1 first-of-type:mt-0">
                  {paragraph}
                </p>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function secondsPosition(seconds: number) {
  return `${((seconds / verba.engineAxisSeconds) * 100).toFixed(3)}%`;
}

function EnginePlan() {
  const ticks = [0, 0.5, 1, 1.5, 2];
  const legend = [
    { label: "Waiting", swatch: "h-3 w-5 bg-signal-amber" },
    { label: "Text on screen", swatch: "h-3 w-5 bg-signal-green" },
    { label: "Text lands", swatch: "h-3 w-0.5 bg-foreground" },
  ];

  return (
    <div className="max-w-[56rem]">
      <div
        aria-hidden="true"
        className="[--label-column:0rem] md:[--label-column:11rem]"
      >
        <div className="relative ml-(--label-column) h-6 border-b border-foreground">
          {ticks.map((tick) => (
            <span
              key={tick}
              className={cn(
                "readout absolute bottom-0 border-l border-foreground pb-1 pl-1 text-xs leading-none",
                tick === verba.engineAxisSeconds &&
                  "-translate-x-full border-r border-l-0 pr-1 pl-0",
              )}
              style={{ left: secondsPosition(tick) }}
            >
              {tick.toFixed(1)}
            </span>
          ))}
        </div>

        <ol>
          {verba.engines.map((engine) => (
            <li
              key={engine.id}
              className="border-b border-border pt-3 md:grid md:grid-cols-[var(--label-column)_1fr] md:items-center md:pt-0"
            >
              <p className="flex items-baseline justify-between gap-3 text-sm font-bold md:pr-4">
                {engine.name}
                <span className="readout font-semibold">{engine.readout}</span>
              </p>
              <div className="relative h-10 md:h-12">
                <span
                  className="absolute inset-y-2 left-0 bg-signal-amber"
                  style={{ width: secondsPosition(engine.seconds) }}
                />
                <span
                  className="absolute inset-y-2 right-0 bg-signal-green"
                  style={{ left: secondsPosition(engine.seconds) }}
                />
                <span
                  className="absolute inset-y-0 w-0.5 bg-foreground"
                  style={{ left: secondsPosition(engine.seconds) }}
                />
              </div>
            </li>
          ))}
        </ol>
      </div>

      <p className="sr-only">
        Seconds from the end of speech to the text:{" "}
        {verba.engines
          .map((engine) => `${engine.name} ${engine.readout}`)
          .join(", ")}
        .
      </p>

      <p className="mt-4 max-w-[65ch] leading-relaxed">{verba.engineNote}</p>

      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
        {legend.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span aria-hidden="true" className={item.swatch} />
            {item.label}
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <RuledList items={verba.engineDetails} />
      </div>
    </div>
  );
}

function DownloadRow({ download }: { download: Download }) {
  return (
    <li
      aria-labelledby={`download-${download.id}`}
      className="grid gap-x-8 gap-y-3 border-b border-sheet/40 py-6 md:grid-cols-[13rem_1fr_auto] md:items-center"
    >
      <h3
        id={`download-${download.id}`}
        className="text-2xl font-extrabold tracking-tight md:text-3xl"
      >
        {download.platform}
      </h3>

      <div>
        <p className="max-w-[55ch] leading-snug">{download.how}</p>
        <p className="mt-1 text-sm">{download.requirement}</p>
      </div>

      {download.href ? (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:flex-col md:items-end">
          <Button
            size="lg"
            className="h-11 bg-sheet px-5 text-base text-ink hover:bg-sheet/85"
            asChild
          >
            <a href={download.href}>
              <DownloadIcon data-icon="inline-start" />
              Download
            </a>
          </Button>
          {download.alternate && (
            <a
              href={download.alternate.href}
              className="text-sm font-semibold underline underline-offset-4"
            >
              {download.alternate.label}
            </a>
          )}
        </div>
      ) : (
        <p className="max-w-[26ch] text-sm font-semibold md:text-right">
          {download.unavailable}
        </p>
      )}
    </li>
  );
}

function Downloads() {
  return (
    <section
      id="download"
      aria-labelledby="download-title"
      className="scroll-mt-14 bg-signal-green text-sheet [--ring:var(--sheet)]"
    >
      <div className="page-container py-16 md:py-24">
        <div className="grid gap-x-8 gap-y-4 md:grid-cols-[1fr_auto] md:items-end">
          <h2
            id="download-title"
            className="max-w-[18ch] text-4xl leading-[0.95] font-black tracking-tight md:text-6xl"
          >
            Free on every device.
          </h2>
          <p className="max-w-[40ch] text-lg">{verba.downloadNote}</p>
        </div>

        <ul className="mt-10 border-t-2 border-sheet md:mt-14">
          {verba.downloads.map((download) => (
            <DownloadRow key={download.id} download={download} />
          ))}
        </ul>

        <div className="mt-12 grid gap-x-8 md:grid-cols-[13rem_1fr]">
          <h3 className="text-2xl font-extrabold tracking-tight">
            Security warning?
          </h3>
          <div className="mt-4 max-w-[70ch] md:mt-0">
            <p className="leading-relaxed">{verba.warningIntro}</p>
            <ul className="mt-4 border-t border-sheet/40">
              {verba.warnings.map((warning) => (
                <li
                  key={warning}
                  className="border-b border-sheet/40 py-3 leading-relaxed"
                >
                  <FormattedText text={warning} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 grid gap-x-8 md:grid-cols-[13rem_1fr]">
          <h3 className="text-2xl font-extrabold tracking-tight">
            Xiaomi phone?
          </h3>
          <p className="mt-4 max-w-[70ch] leading-relaxed md:mt-0">
            <FormattedText text={verba.xiaomi} />
          </p>
        </div>
      </div>
    </section>
  );
}

export default function VerbaPage() {
  return (
    <main className="pt-14">
      <div className="page-container">
        <header className="grid gap-x-12 gap-y-10 py-10 md:grid-cols-[1fr_22rem] md:py-14 lg:grid-cols-[1fr_27rem] lg:gap-x-20">
          <div>
            <h1 className="text-5xl leading-[0.95] font-black tracking-[-0.03em] md:text-7xl">
              {verba.name}
            </h1>
            <p className="mt-5 text-xl font-semibold md:text-3xl md:leading-tight">
              {verba.promise}
            </p>
            <p className="mt-4 max-w-[60ch] leading-relaxed text-muted-foreground">
              {verba.intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {availableDownloads.map((download, index) => (
                <Button
                  key={download.id}
                  size="lg"
                  variant={index === 0 ? "default" : "outline"}
                  className="h-11 px-5 text-base"
                  asChild
                >
                  <a href={download.href}>
                    <DownloadIcon data-icon="inline-start" />
                    {index === 0
                      ? `Download for ${download.platform}`
                      : download.platform}
                  </a>
                </Button>
              ))}
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Free.{" "}
              <a href="#download" className="underline underline-offset-4">
                What each one needs
              </a>
            </p>
          </div>

          <DictationSample
            sample={verba.smartSample}
            className="self-start md:col-start-2 md:row-span-2 md:row-start-1"
          />

          <ParameterTable
            heading="At a glance"
            parameters={verba.facts}
            className="max-w-md md:col-start-1"
          />
        </header>
      </div>

      <div aria-hidden="true" className="page-container flex h-2">
        <span className="flex-1 bg-signal-green" />
        <span className="w-6 bg-signal-amber" />
        <span className="w-16 bg-signal-red" />
      </div>

      <div className="page-container">
        <SheetSection id="engines" title="Two engines">
          <EnginePlan />
        </SheetSection>

        <SheetSection id="smart" title="What Smart fixes">
          <RuledList items={verba.fixes} />
        </SheetSection>

        <SheetSection id="command" title="Command">
          <p className="max-w-[65ch] leading-relaxed">{verba.command}</p>
          <DictationSample
            sample={verba.commandSample}
            className="mt-6 max-w-md"
          />
        </SheetSection>
      </div>

      <Downloads />

      <div className="page-container">
        <SheetSection id="built" title="How it is built">
          <RuledList items={verba.built} />
        </SheetSection>

        <SheetSection id="privacy" title="Privacy">
          <p className="max-w-[65ch] leading-relaxed">{verba.privacy}</p>
          <p className="mt-4">
            <ExternalLink
              href={verba.privacyUrl}
              className="font-semibold underline underline-offset-4"
            >
              Read the privacy policy
            </ExternalLink>
          </p>
        </SheetSection>

        <SheetSection id="owner" title="Who builds it">
          <p className="max-w-[65ch] leading-relaxed">{verba.owner}</p>
          <p className="mt-4">
            <Link
              href="/#experience"
              className="font-semibold underline underline-offset-4"
            >
              See my work
            </Link>
          </p>
        </SheetSection>
      </div>
    </main>
  );
}
