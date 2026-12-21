import type { Metadata } from "next";
import { ExternalLink } from "@/components/external-link";
import { InfoSections } from "@/components/info-sections";
import { PageHeader } from "@/components/page-header";
import { nowSections } from "@/data/now";

export const metadata: Metadata = {
  title: "Now | Nahid Hasan",
  description: "What I'm currently working on, learning, and exploring.",
};

export default function NowPage() {
  return (
    <main>
      <PageHeader
        title="What I'm doing now"
        description={
          <p>
            Updated December 2026, inspired by{" "}
            <ExternalLink
              href="https://nownownow.com/about"
              className="font-semibold underline"
            >
              nownownow.com
            </ExternalLink>
          </p>
        }
      />

      <InfoSections sections={nowSections} />
    </main>
  );
}
