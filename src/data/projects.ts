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
    name: "AI-native commerce system",
    description:
      "The storefront, order system and dashboard my own cash-on-delivery e-commerce business runs on every day. An AI agent works inside it, and a person approves every action that cannot be undone.",
    role: "Own business",
    startDate: "2026-08",
    endDate: null,
    highlights: [
      "Processed **2,400+ orders** through it since Sep 2026, **1,600+ of them shipped** to customers.",
      "Built an **in-app AI agent with 25 tools** that reads and edits orders and tasks through the dashboard's own routes, from typed requests or pasted screenshots. Confirming, booking, cancelling and deleting come back as buttons that **only a person can press**.",
      "Wrote my own **MCP server with 8 read-only tools**, so an AI assistant can answer questions about sales and deliveries from live data. A build check fails if customer contact details or a write could ever leave it.",
      "Replaced the multi-step checkout with a **3-field order form**: a Cloudflare Worker validates it, creates the Shopify order **once even when the customer retries**, and reports the purchase to Meta and TikTok from the server only after the order is confirmed by phone.",
      "Integrated **3 couriers** for booking and live parcel tracking, with cash-amount mismatch warnings, a courier-history check on each phone number, and Telegram alerts.",
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Cloudflare Workers",
      "D1",
      "Durable Objects",
      "Shopify Liquid",
      "Gemini API",
      "MCP",
    ],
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
