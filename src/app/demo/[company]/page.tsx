import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CallFailureNotice } from "@/components/call-failure-notice";
import { CallWidget } from "@/components/call-widget";
import { demoScenarios, demos } from "@/data/demos";

type DemoPageProps = {
  params: Promise<{ company: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(demos).map((company) => ({ company }));
}

export async function generateMetadata({
  params,
}: DemoPageProps): Promise<Metadata> {
  const demo = demos[(await params).company];

  return {
    title: `Phone agent demo for ${demo?.company} | Nahid Hasan`,
    description: "A private demo.",
    robots: { index: false, follow: false },
  };
}

export default async function DemoPage({ params }: DemoPageProps) {
  const demo = demos[(await params).company];
  if (!demo) notFound();

  return (
    <main className="on-field pt-16">
      <div className="page-container grid gap-12 py-12 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-20">
        <div>
          <p className="font-medium">Demo made by Nahid for {demo.company}</p>
          <h1 className="page-title mt-4 max-w-[12ch]">
            Your phone, after {demo.closesAt}
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed">
            Your site says a person answers {demo.phoneHours}. I built this AI
            agent for the calls that come after that. It learned your services,
            towns and hours from your site on {demo.readOn}.
          </p>
        </div>

        <div className="rounded-3xl bg-white p-5 text-deep sm:p-8">
          <h2 className="text-2xl font-bold tracking-tight">
            Call it like a customer would
          </h2>
          <CallWidget widgetKey={demo.widgetKey} />
          <CallFailureNotice />
          <p className="mt-4 text-sm leading-relaxed">
            Your browser will ask for the microphone. The call is recorded so I
            can improve the agent. Visits go to a test calendar, not to yours.
          </p>
        </div>

        <section aria-labelledby="try-title" className="lg:col-span-2">
          <h2 id="try-title" className="text-2xl font-bold tracking-tight">
            Not sure what to say? Try one of these
          </h2>
          <ul className="mt-6 grid gap-6 border-t-2 border-deep pt-6 md:grid-cols-3 md:gap-8">
            {demoScenarios.map((scenario) => (
              <li key={scenario.title}>
                <h3 className="font-semibold">{scenario.title}</h3>
                <p className="mt-2 text-lg leading-relaxed">
                  “{scenario.line}”
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <script
        async
        src="https://app.nahidbuilds.dev/widget.js"
        data-client-key={demo.widgetKey}
      />
    </main>
  );
}
