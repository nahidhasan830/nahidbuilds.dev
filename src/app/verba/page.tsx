import { Download as DownloadIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { DemoFrame } from "@/components/demos/demo-frame";
import { DictationDemo } from "@/components/demos/dictation-demo";
import { ExternalLink } from "@/components/external-link";
import { FormattedText } from "@/components/formatted-text";
import { Button } from "@/components/ui/button";
import { type Download, verba } from "@/data/verba";

export const metadata: Metadata = {
  title: "Verba | Talk. It types.",
  description:
    "Free voice dictation for Mac, Windows and Android. Hold a key, speak, let go: your words land wherever you are typing, about a second later. Built by Nahid Hasan.",
};

const availableDownloads = verba.downloads.filter(
  (download) => download.href !== undefined,
);

function PageSection({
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
      className="grid scroll-mt-16 gap-x-16 gap-y-5 border-t py-12 first:border-t-0 md:py-16 lg:grid-cols-[18rem_1fr]"
    >
      <h2
        id={`${id}-title`}
        className="text-3xl font-bold tracking-tight md:text-4xl"
      >
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}

function TextList({ items }: { items: readonly string[] }) {
  return (
    <ul className="max-w-[70ch] space-y-4 leading-relaxed">
      {items.map((item) => (
        <li key={item}>
          <FormattedText text={item} />
        </li>
      ))}
    </ul>
  );
}

function Facts() {
  return (
    <dl className="page-container grid grid-cols-2 gap-6 py-8 md:grid-cols-4 md:py-10">
      {verba.facts.map((fact) => (
        <div key={fact.label} className="flex flex-col-reverse justify-end">
          <dt className="text-muted-foreground">{fact.label}</dt>
          <dd className="font-heading text-3xl font-bold tracking-tight">
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function EngineTimes() {
  return (
    <>
      <ol className="max-w-[56rem] space-y-5">
        {verba.engines.map((engine) => (
          <li key={engine.id}>
            <p className="flex justify-between font-semibold tabular-nums">
              {engine.name}
              <span>{engine.readout}</span>
            </p>
            <div aria-hidden="true" className="mt-2 h-4 rounded-full bg-panel">
              <div
                className="h-full rounded-full bg-field"
                style={{
                  width: `${(engine.seconds / verba.engineAxisSeconds) * 100}%`,
                }}
              />
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-6 mb-8 max-w-[65ch] text-muted-foreground">
        {verba.engineNote}
      </p>
      <TextList items={verba.engineDetails} />
    </>
  );
}

function CommandExample() {
  return (
    <DemoFrame title="Command" note="Example" className="bg-panel">
      <p className="mt-5 ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-deep px-4 py-2.5 text-paper">
        {verba.commandExample.spoken}
      </p>
      <div className="mt-5 space-y-2 leading-relaxed">
        {verba.commandExample.typed.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </DemoFrame>
  );
}

function DownloadCard({ download }: { download: Download }) {
  return (
    <li
      aria-labelledby={`download-${download.id}`}
      className="flex flex-col rounded-3xl bg-muted p-6"
    >
      <h3
        id={`download-${download.id}`}
        className="text-2xl font-bold tracking-tight"
      >
        {download.platform}
      </h3>
      <p className="mt-3 leading-relaxed">{download.how}</p>
      <p className="mt-2 mb-6 text-sm text-muted-foreground">
        {download.requirement}
      </p>

      {download.href ? (
        <div className="mt-auto">
          <Button size="lg" className="w-full" asChild>
            <a href={download.href}>
              <DownloadIcon data-icon="inline-start" />
              Download
            </a>
          </Button>
          {download.alternate && (
            <a
              href={download.alternate.href}
              className="flex min-h-11 items-center justify-center text-sm font-medium underline"
            >
              {download.alternate.label}
            </a>
          )}
        </div>
      ) : (
        <p className="mt-auto text-sm font-medium">{download.unavailable}</p>
      )}
    </li>
  );
}

function Downloads() {
  return (
    <section
      id="download"
      aria-labelledby="download-title"
      className="on-deep scroll-mt-16"
    >
      <div className="page-container py-16 md:py-28">
        <h2 id="download-title" className="section-title">
          Free on every device.
        </h2>
        <p className="mt-4 max-w-[50ch] text-lg text-muted-foreground">
          {verba.downloadNote}
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {verba.downloads.map((download) => (
            <DownloadCard key={download.id} download={download} />
          ))}
        </ul>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">
              Security warning?
            </h3>
            <p className="mt-4 mb-4 max-w-[70ch] leading-relaxed">
              {verba.warningIntro}
            </p>
            <TextList items={verba.warnings} />
          </div>
          <div>
            <h3 className="text-2xl font-bold tracking-tight">Xiaomi phone?</h3>
            <p className="mt-4 max-w-[70ch] leading-relaxed">
              <FormattedText text={verba.xiaomi} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function VerbaPage() {
  return (
    <main>
      <header className="on-field pt-16">
        <div className="page-container grid items-center gap-10 py-10 md:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <h1 className="page-title">{verba.name}</h1>
            <p className="mt-4 font-heading text-2xl font-semibold md:text-4xl">
              {verba.promise}
            </p>
            <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">
              {verba.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {availableDownloads.map((download, index) => (
                <Button
                  key={download.id}
                  size="lg"
                  variant={index === 0 ? "default" : "outline"}
                  asChild
                >
                  <a href={download.href}>
                    <DownloadIcon data-icon="inline-start" />
                    {download.platform}
                  </a>
                </Button>
              ))}
            </div>
            <a
              href="#download"
              className="mt-2 inline-flex min-h-11 items-center text-sm font-medium underline"
            >
              What each one needs
            </a>
          </div>

          <DictationDemo />
        </div>
      </header>

      <Facts />

      <div className="page-container border-t">
        <PageSection id="engines" title="Two engines">
          <EngineTimes />
        </PageSection>

        <PageSection id="smart" title="What Smart fixes">
          <TextList items={verba.fixes} />
        </PageSection>

        <PageSection id="command" title="Command">
          <div className="grid gap-8 xl:grid-cols-2">
            <p className="max-w-[65ch] leading-relaxed">{verba.command}</p>
            <CommandExample />
          </div>
        </PageSection>
      </div>

      <Downloads />

      <div className="page-container">
        <PageSection id="built" title="How it is built">
          <TextList items={verba.built} />
        </PageSection>

        <PageSection id="privacy" title="Privacy">
          <p className="max-w-[65ch] leading-relaxed">{verba.privacy}</p>
          <ExternalLink
            href={verba.privacyUrl}
            className="mt-2 inline-flex min-h-11 items-center font-semibold underline"
          >
            Read the privacy policy
          </ExternalLink>
        </PageSection>

        <PageSection id="owner" title="Who builds it">
          <p className="max-w-[65ch] leading-relaxed">{verba.owner}</p>
          <Link
            href="/#experience"
            className="mt-2 inline-flex min-h-11 items-center font-semibold underline"
          >
            See my work
          </Link>
        </PageSection>
      </div>
    </main>
  );
}
