export interface Service {
  id: string;
  name: string;
  audience: string;
  summary: string;
  href: string;
  startDate: string;
  endDate: string | null;
}

export const services: Service[] = [
  {
    id: "talkswarm",
    name: "Talkswarm",
    audience:
      "For businesses that get customer enquiries by chat. Built first for real estate agencies.",
    summary:
      "AI chat agents that answer a business's customer enquiries in about 15 seconds, at any hour, then hand the conversation to its team. I set each one up and run it.",
    href: "/services/talkswarm",
    startDate: "2026-12",
    endDate: null,
  },
];
