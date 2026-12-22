import { missedCallService } from "@/data/services";

export const siteConfig = {
  name: "Nahid Hasan",
  title: "Full-Stack Software Engineer",
  headline: "I build software that real work runs on.",
  summary:
    "4+ years of remote experience building data-intensive traffic-safety analytics SaaS with React, TypeScript, Node.js, and AWS serverless, serving ~2,000 government and private-sector sites.",

  results: [
    { label: "Sites served", value: "~2,000" },
    { label: "Features and fixes shipped", value: "750+" },
    { label: "Metric understatement fixed", value: "up to 28%" },
    { label: "Network requests cut", value: "up to 80%" },
  ],

  socials: {
    github: "https://github.com/nahidhasan830",
    linkedin: "https://linkedin.com/in/nahidhasan830",
    email: "nahidhasan830@gmail.com",
  },

  resumeUrl:
    "https://drive.google.com/uc?export=download&id=1dWbYI3e4vC49nQrTX2QGjjuEZmMuui01",
} as const;

export type NavItem = {
  label: string;
  href: string;
  icon: "home" | "folder" | "user" | "file" | "mail" | "mic" | "phone";
  keywords?: string[];
  showInNav?: boolean;
  showInFooter?: boolean;
};

export const navItems: NavItem[] = [
  {
    label: "Home",
    href: "/",
    icon: "home",
    keywords: ["start", "index", "main"],
    showInNav: false,
  },
  {
    label: "Projects",
    href: "/#projects",
    icon: "folder",
    keywords: ["work", "portfolio", "code"],
  },
  {
    label: "Products",
    href: "/#products",
    icon: "mic",
    keywords: ["verba", "dictation", "voice", "speech", "download", "free"],
  },
  {
    label: "Missed calls service",
    href: missedCallService.href,
    icon: "phone",
    keywords: ["services", "hvac", "phone", "agent", "heating", "cooling"],
    showInNav: false,
    showInFooter: true,
  },
  {
    label: "Experience",
    href: "/#experience",
    icon: "user",
    keywords: ["work", "career", "jobs", "history", "timeline"],
  },
  {
    label: "Now",
    href: "/now",
    icon: "user",
    keywords: ["current", "doing", "today", "status"],
  },
  {
    label: "Uses",
    href: "/uses",
    icon: "file",
    keywords: ["setup", "tools", "gear", "hardware", "software", "stack"],
  },
];

export const visibleNavItems = navItems.filter(
  (item) => item.showInNav !== false,
);

export const footerNavItems = navItems.filter(
  (item) => item.showInNav !== false || item.showInFooter,
);

export const serviceNavItems: Pick<NavItem, "label" | "href">[] = [
  { label: "Sample calls", href: `${missedCallService.href}#sample-calls` },
  { label: "How it works", href: `${missedCallService.href}#how-it-works` },
  { label: "Pricing", href: `${missedCallService.href}#pricing` },
  { label: "Questions", href: `${missedCallService.href}#questions` },
];
