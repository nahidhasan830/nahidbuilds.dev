import type { InfoSection } from "@/components/info-sections";

export const nowSections: InfoSection[] = [
  {
    title: "Building",
    items: [
      {
        content: (
          <>
            Software for my own e-commerce business: an{" "}
            <strong className="text-foreground">
              order management dashboard
            </strong>
            , the storefront, and Re-Target, a customer outreach platform.
          </>
        ),
      },
    ],
  },
  {
    title: "Learning",
    items: [
      {
        content: (
          <>
            Deepening{" "}
            <strong className="text-foreground">agentic engineering</strong> —
            directing Claude Code, OpenAI Codex, and related tools with clear
            specs and architecture to ship production-ready software.
          </>
        ),
      },
      {
        content: (
          <>
            Improving my{" "}
            <strong className="text-foreground">system design</strong> skills
            for scalable architectures.
          </>
        ),
      },
    ],
  },
  {
    title: "Life",
    body: (
      <p>
        Based in Bangladesh. Focused on building my skills and shipping projects
        that solve real problems.
      </p>
    ),
  },
];
