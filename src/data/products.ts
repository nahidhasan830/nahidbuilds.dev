export interface Product {
  id: string;
  name: string;
  audience: string;
  summary: string;
  href: string;
  startDate: string;
  endDate: string | null;
}

export const products: Product[] = [
  {
    id: "verba",
    name: "Verba",
    audience: "Free for everyone on Mac, Windows and Android.",
    summary:
      "Voice dictation that types where you are typing. Hold a key, speak, let go, and the text lands about a second later, with the fillers gone and the numbers, dates and email addresses written properly.",
    href: "/verba",
    startDate: "2026-12",
    endDate: null,
  },
];
