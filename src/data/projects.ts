export interface Project {
  id: string;
  name: string;
  description: string;
  role: string;
  startDate: string;
  endDate: string | null;
  highlights?: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "order-desk",
    name: "Order management dashboard",
    description:
      "The dashboard my own e-commerce business runs on. Every cash-on-delivery order moves through phone confirmation, courier booking, and delivery tracking in one place.",
    role: "Own business",
    startDate: "2026-09",
    endDate: null,
    highlights: [
      "Processed **2,200+ orders** through it since Sep 2026, **1,500+ of them shipped** to customers.",
      "Built **work queues for the whole order flow** (to confirm, ready to book, booked, cancelled), used one-handed on a phone during customer calls.",
      "Replaced a third-party order app with **my own order system**: a Cloudflare Worker validates a 3-field form, creates the Shopify order, and reports server-side purchase events to Meta and TikTok once the order is confirmed by phone.",
      "Integrated **courier booking and tracking** with live parcel status, cash-amount mismatch warnings, and Telegram alerts on parcel activity.",
      "Built an **in-app AI assistant** that reads and edits orders through the dashboard's own routes; confirming, booking, cancelling, and deleting always wait for a person's press.",
      "Added **role-based accounts with four roles**, a task board, PDF customer invoices, order merging, and a courier-history check on each phone number.",
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Cloudflare Workers",
      "Shopify",
    ],
  },
  {
    id: "storefront",
    name: "Cash-on-delivery storefront",
    description:
      "Shopify storefront for the same business, with a 3-field order form in place of the multi-step checkout and a mobile performance budget (LCP under 2.5 s).",
    role: "Own business",
    startDate: "2026-08",
    endDate: null,
    techStack: ["Shopify Liquid", "JavaScript", "CSS", "Cloudflare Workers"],
  },
  {
    id: "re-target",
    name: "Re-Target",
    description:
      "Invite-only, multi-tenant application that imports customers from delivered courier shipments and sends personalized WhatsApp campaigns through paced background queues.",
    role: "Own product",
    startDate: "2026-10",
    endDate: null,
    techStack: [
      "Astro",
      "TypeScript",
      "Cloudflare Workers",
      "D1",
      "Drizzle ORM",
      "R2",
    ],
    githubUrl: "https://github.com/nahidhasan830/Re-Target",
  },
  {
    id: "nahidarb-x",
    name: "NahidArbX",
    description:
      "Real-time analytics platform with a 4-stage pipeline that ingests, matches, and normalizes live odds data from 4+ external providers, plus automated ML retraining.",
    role: "Personal project",
    startDate: "2025-09",
    endDate: "2026-09",
    techStack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "LightGBM",
      "Cloud Run Jobs",
    ],
    githubUrl: "https://github.com/nahidhasan830/nahidArbX",
  },
];
