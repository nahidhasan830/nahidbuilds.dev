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
      "Every enquiry answered in about 15 seconds, even at 2\u00a0a.m., then handed to your team as a meeting to close. You try it on your own business before you pay, and I run it.",
    href: "/services/talkswarm",
    startDate: "2026-12",
    endDate: null,
  },
];
