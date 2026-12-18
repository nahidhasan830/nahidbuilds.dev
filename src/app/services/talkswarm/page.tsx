import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ContactButton } from "@/components/contact-button";
import { FormattedText } from "@/components/formatted-text";
import { ParameterTable } from "@/components/parameter-table";
import { Button } from "@/components/ui/button";
import { type Plan, type StepPhase, talkswarm } from "@/data/talkswarm";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Talkswarm | No enquiry waits until morning",
  description:
    "Every customer enquiry answered in about 15 seconds, even at 2 a.m., then handed to your team as a meeting to close. Try it on your own business before you pay. Set up and run by Nahid Hasan. Plans from $290 a month.",
};

const railColor: Record<StepPhase, string> = {
  customer: "bg-foreground",
  agent: "bg-signal-green",
  handover: "bg-signal-amber",
  team: "bg-signal-green",
};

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

function ChatSample() {
  return (
    <figure className="self-start border-t-2 border-foreground md:col-start-2 md:row-span-2 md:row-start-1">
      <figcaption className="flex items-baseline justify-between gap-4 border-b border-border py-2.5">
        <span className="font-bold">Example chat</span>
        <span className="text-sm text-muted-foreground">
          A real estate enquiry at night
        </span>
      </figcaption>
      <ol className="chat-sweep">
        {talkswarm.chat.map((line) => (
          <li
            key={line.time}
            className="grid grid-cols-[4.75rem_0.375rem_1fr] gap-x-3"
          >
            <span className="readout pt-3 text-xs text-muted-foreground">
              {line.time}
            </span>
            <span aria-hidden="true" className={railColor[line.phase]} />
            <p className="border-b border-border py-2.5 leading-snug">
              <span className="block text-sm font-bold">{line.speaker}</span>
              {line.text}
            </p>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function hourPosition(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return `${(((hours + minutes / 60) / 24) * 100).toFixed(3)}%`;
}

function DayPlan() {
  const { officeOpen, officeClose, enquiries, note } = talkswarm.day;
  const hours = [0, 3, 6, 9, 12, 15, 18, 21, 24];
  const tracks = [
    { name: "Your team alone", office: true },
    { name: "With Talkswarm", office: false },
  ];
  const legend = [
    { label: "Answering", swatch: "h-3 bg-signal-green" },
    { label: "Office closed", swatch: "h-0.5 bg-signal-red" },
    { label: "Enquiry", swatch: "h-3 w-0.5 bg-foreground" },
  ];

  return (
    <div className="max-w-[56rem]">
      <div
        aria-hidden="true"
        className="relative [--label-column:0rem] md:[--label-column:9rem]"
      >
        <div className="relative ml-(--label-column) h-6 border-b border-foreground">
          {hours.map((hour) => (
            <span
              key={hour}
              className={cn(
                "readout absolute bottom-0 border-l border-foreground pb-1 pl-1 text-xs leading-none",
                hour % 6 !== 0 && "hidden sm:block",
                hour === 24 &&
                  "-translate-x-full border-r border-l-0 pr-1 pl-0",
              )}
              style={{ left: hourPosition(`${hour}:00`) }}
            >
              {String(hour).padStart(2, "0")}
            </span>
          ))}
        </div>

        <ol>
          {tracks.map((track) => (
            <li
              key={track.name}
              className="border-b border-border pt-3 md:grid md:grid-cols-[var(--label-column)_1fr] md:items-center md:pt-0"
            >
              <p className="text-sm font-bold md:pr-4">{track.name}</p>
              <div className="relative h-10 md:h-12">
                {track.office ? (
                  <>
                    <span
                      className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-signal-red"
                      style={{
                        left: 0,
                        width: hourPosition(`${officeOpen}:00`),
                      }}
                    />
                    <span
                      className="absolute inset-y-2 bg-signal-green"
                      style={{
                        left: hourPosition(`${officeOpen}:00`),
                        width: hourPosition(`${officeClose - officeOpen}:00`),
                      }}
                    />
                    <span
                      className="absolute top-1/2 right-0 h-0.5 -translate-y-1/2 bg-signal-red"
                      style={{ left: hourPosition(`${officeClose}:00`) }}
                    />
                  </>
                ) : (
                  <span className="absolute inset-x-0 inset-y-2 bg-signal-green" />
                )}
                {enquiries.map((time) => (
                  <span
                    key={time}
                    className="absolute inset-y-0 w-0.5 bg-foreground"
                    style={{ left: hourPosition(time) }}
                  />
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="relative mt-1.5 ml-0 h-5 md:ml-36" aria-hidden="true">
        {enquiries.map((time) => (
          <span
            key={time}
            className="readout absolute hidden -translate-x-1/2 text-xs text-muted-foreground sm:block"
            style={{ left: hourPosition(time) }}
          >
            {time}
          </span>
        ))}
      </div>

      <p className="mt-4 max-w-[65ch] leading-relaxed">{note}</p>
      <p className="sr-only">
        Enquiries at {enquiries.join(", ")}. Office open from {officeOpen}:00 to{" "}
        {officeClose}:00.
      </p>

      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
        {legend.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className={cn(item.swatch, !item.swatch.includes("w-") && "w-5")}
            />
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function EnquiryPlan() {
  return (
    <ol className="max-w-[70ch]">
      {talkswarm.steps.map((step) => (
        <li
          key={step.title}
          className="grid grid-cols-[0.5rem_1fr] gap-x-4 md:grid-cols-[0.625rem_1fr] md:gap-x-6"
        >
          <span aria-hidden="true" className={railColor[step.phase]} />
          <div className="border-b border-border py-4">
            <h3 className="text-lg font-bold">{step.title}</h3>
            <p className="mt-1 leading-relaxed text-muted-foreground">
              {step.detail}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function PlanColumn({ plan }: { plan: Plan }) {
  const rule = plan.suggested ? "border-ink/25" : "border-sheet/40";

  return (
    <li
      aria-labelledby={`plan-${plan.id}`}
      className={cn(
        "flex flex-col px-5 py-7 md:px-7 md:py-8",
        plan.suggested
          ? "bg-sheet text-ink [--ring:var(--ink)]"
          : "border-sheet/40 not-first:border-t md:not-first:border-t-0 md:not-first:border-l",
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3
          id={`plan-${plan.id}`}
          className="text-2xl font-extrabold tracking-tight md:text-3xl"
        >
          {plan.name}
        </h3>
        {plan.suggested && (
          <p className="text-sm font-semibold">The plan I suggest</p>
        )}
      </div>
      <p className="mt-2 leading-snug">{plan.audience}</p>

      <p className="mt-6 flex items-baseline gap-2">
        <span className="readout text-5xl font-semibold tracking-tight">
          {plan.price}
        </span>
        <span className="font-semibold">a month</span>
      </p>
      <p className="mt-1 text-sm">
        Founding price. Then{" "}
        <span className="readout font-semibold">{plan.listPrice}</span> a month.
      </p>

      <dl className={cn("mt-6 border-t", rule)}>
        <div className={cn("flex items-baseline gap-2 border-b py-2.5", rule)}>
          <dt className="text-sm">Conversations a month</dt>
          <span
            aria-hidden="true"
            className="flex-1 border-b border-dotted border-current opacity-40"
          />
          <dd className="readout font-semibold">{plan.conversations}</dd>
        </div>
        <div className={cn("border-b py-2.5", rule)}>
          <dt className="sr-only">Channels</dt>
          <dd className="text-sm font-semibold">{plan.channels}</dd>
        </div>
      </dl>

      <p className="mt-6 font-bold">{plan.lead}</p>
      <ul className="mt-2 mb-8 space-y-2.5">
        {plan.features.map((feature) => (
          <li key={feature.text} className="flex gap-2.5 leading-snug">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>
              {feature.text}
              {feature.testing && (
                <span className="text-sm font-semibold"> (in testing)</span>
              )}
            </span>
          </li>
        ))}
      </ul>

      <ContactButton
        label="Start with a demo"
        className={cn(
          "mt-auto w-full sm:w-auto sm:self-start",
          plan.suggested
            ? "bg-ink text-sheet hover:bg-ink/85"
            : "bg-sheet text-ink hover:bg-sheet/85",
        )}
      />
    </li>
  );
}

function Plans() {
  return (
    <section
      id="plans"
      aria-labelledby="plans-title"
      className="scroll-mt-14 bg-signal-green text-sheet [--ring:var(--sheet)]"
    >
      <div className="page-container py-16 md:py-24">
        <div className="grid gap-x-8 gap-y-4 md:grid-cols-[1fr_auto] md:items-end">
          <h2
            id="plans-title"
            className="max-w-[18ch] text-4xl leading-[0.95] font-black tracking-tight md:text-6xl"
          >
            Pick a plan after you have seen it work.
          </h2>
          <p className="max-w-[40ch] text-lg">
            Every plan starts with a demo on your own business and a 14-day free
            trial. My first 5 clients keep the founding price for 12 months.
          </p>
        </div>

        <ul className="mt-10 grid border-y-2 border-sheet md:mt-14 md:grid-cols-3">
          {talkswarm.plans.map((plan) => (
            <PlanColumn key={plan.id} plan={plan} />
          ))}
        </ul>

        <dl className="grid grid-cols-2 border-b border-sheet/40 md:grid-cols-4">
          {talkswarm.terms.map((term) => (
            <div key={term.label} className="py-4 pr-4">
              <dt className="text-sm">{term.label}</dt>
              <dd className="readout mt-1 text-lg font-semibold">
                {term.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-x-8 md:grid-cols-[13rem_1fr]">
          <h3 className="text-2xl font-extrabold tracking-tight">
            How it starts
          </h3>
          <ol className="mt-4 max-w-[70ch] border-t border-sheet/40 md:mt-0">
            {talkswarm.start.map((item) => (
              <li
                key={item}
                className="border-b border-sheet/40 py-3 leading-relaxed"
              >
                <FormattedText text={item} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function TalkswarmPage() {
  return (
    <main className="pt-14">
      <div className="page-container">
        <header className="grid gap-x-12 gap-y-10 py-10 md:grid-cols-[1fr_22rem] md:py-14 lg:grid-cols-[1fr_27rem] lg:gap-x-20">
          <div>
            <h1 className="text-5xl leading-[0.95] font-black tracking-[-0.03em] md:text-7xl">
              {talkswarm.name}
            </h1>
            <p className="mt-5 max-w-[24ch] text-xl font-semibold text-balance md:text-3xl md:leading-tight">
              {talkswarm.promise}
            </p>
            <p className="mt-4 max-w-[60ch] leading-relaxed text-muted-foreground">
              {talkswarm.intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ContactButton label="Ask for a demo" />
              <Button
                size="lg"
                variant="outline"
                className="h-11 px-5 text-base"
                asChild
              >
                <a href="#plans">See the plans</a>
              </Button>
            </div>
          </div>

          <ChatSample />

          <ParameterTable
            heading="Service plan"
            parameters={talkswarm.plan}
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
        <SheetSection id="day" title="Day and night">
          <DayPlan />
        </SheetSection>

        <SheetSection id="how" title="How one enquiry runs">
          <EnquiryPlan />
        </SheetSection>

        <SheetSection id="included" title="What you get">
          <RuledList items={talkswarm.included} />
        </SheetSection>
      </div>

      <Plans />

      <div className="page-container">
        <SheetSection id="owner" title="Who runs it">
          <p className="max-w-[65ch] leading-relaxed">{talkswarm.owner}</p>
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
