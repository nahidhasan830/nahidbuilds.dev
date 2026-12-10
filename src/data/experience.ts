export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  locationType: "remote" | "onsite" | "hybrid";
  startDate: string;
  endDate: string | null;
  achievements: string[];
  techStack: string[];
}

export const experiences: Experience[] = [
  {
    id: "transoft",
    company: "Transoft Solutions",
    role: "Software Engineer",
    location: "Brisbane, Australia",
    locationType: "remote",
    startDate: "2024-10",
    endDate: null,
    achievements: [
      "Unified **3 separate conflict-analytics dashboards** into one analyst workspace with severity, conflict-metric, and road-user filters",
      "Fixed a systemic averaging bug that understated metrics by **up to 28%** across flow, speed, and peak-hour dashboards",
      "Rebuilt the **real-time alerting system** with multi-site, multi-timezone notifications, alert-history reporting, and configurable rules",
      "Cut redundant network requests by **up to 80%** through S3 ETag-based conditional fetching, caching, and lazy frame loading",
      "Built **serverless backends and computer-vision pipeline tooling** with AWS SAM, Lambda, S3, DynamoDB, and CloudFormation",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "AWS SAM",
      "Lambda",
      "S3",
      "DynamoDB",
      "CloudFormation",
    ],
  },
  {
    id: "amag",
    company: "Advanced Mobility Analytics Group",
    role: "Software Developer",
    location: "Brisbane, Australia",
    locationType: "remote",
    startDate: "2022-01",
    endDate: "2024-09",
    achievements: [
      "Built the **conflict heatmap and video-clip product from scratch**, with map views, safety metrics (TTC, PET), and CSV export APIs",
      "Developed **camera calibration tooling** with trajectory visualization, angle-shift detection, and undo/redo workflows",
      "Shipped **speed and traffic-flow analytics** with histograms, percentiles, binned time series, and peak-hour analysis",
      "Resolved **490+ defects**, including **60+ critical issues** such as UI crashes, export failures, and duplicate job submissions",
    ],
    techStack: ["React", "Redux", "Node.js", "AWS SAM", "Lambda", "DynamoDB"],
  },
];
