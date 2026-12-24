export interface CompanyDemo {
  company: string;
  widgetKey: string;
  closesAt: string;
  phoneHours: string;
  readOn: string;
}

export const demos: Record<string, CompanyDemo> = JSON.parse(
  process.env.COMPANY_DEMOS || "{}",
);

export const demoScenarios = [
  {
    title: "An urgent call",
    line: "My heat is out and my mother is 84. Can someone come tonight?",
  },
  {
    title: "A price question",
    line: "How much is it just to have someone look? That sounds like a lot.",
  },
  {
    title: "A gas smell",
    line: "It smells like rotten eggs next to my furnace.",
  },
];
