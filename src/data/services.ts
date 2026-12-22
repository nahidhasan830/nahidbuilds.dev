export interface CallLine {
  speaker: "caller" | "agent";
  text: string;
}

export interface SampleCall {
  id: "tune-up" | "no-heat" | "gas-smell";
  label: string;
  summary: string;
  lines: CallLine[];
  outcome: string;
  details: string;
}

export interface ServicePlan {
  name: string;
  price: string;
  period: string;
  audience: string;
  features: string[];
  highlighted?: boolean;
}

export interface IncludedService {
  id: "setup" | "maintenance" | "support" | "updates" | "number" | "report";
  title: string;
  description: string;
}

const plans: ServicePlan[] = [
  {
    name: "Free trial",
    price: "$0",
    period: "for 7 days",
    audience: "See what it catches before you pay.",
    features: [
      "Up to 100 minutes of calls",
      "Everything the Full plan does",
      "One page at the end showing every call it caught",
    ],
  },
  {
    name: "Starter",
    price: "$249",
    period: "a month",
    audience: "For a small team, up to about 15 missed calls a week.",
    features: [
      "200 minutes a month, about 65 calls of 3 minutes",
      "Takes the name, number, address and problem",
      "Flags urgent calls for your on-call technician",
      "Extra minutes $1 each",
    ],
  },
  {
    name: "Full",
    price: "$497",
    period: "a month",
    audience: "For a busy phone, with the visits booked for you.",
    features: [
      "500 minutes a month, about 165 calls of 3 minutes",
      "Everything in Starter",
      "Books visits into your calendar",
      "Extra minutes $0.50 each",
    ],
    highlighted: true,
  },
];

const included: IncludedService[] = [
  {
    id: "setup",
    title: "Setup and training",
    description: "I build the agent and train it on your company.",
  },
  {
    id: "maintenance",
    title: "Maintenance",
    description: "I check its calls and fix any wrong answers.",
  },
  {
    id: "support",
    title: "Support",
    description: "You write to me directly, and I answer myself.",
  },
  {
    id: "updates",
    title: "Updates",
    description: "New hours, prices or services? Tell me and I change them.",
  },
  {
    id: "number",
    title: "Phone number",
    description: "The agent's own US number is in the price.",
  },
  {
    id: "report",
    title: "Monthly report",
    description: "The calls it answered and what came of them.",
  },
];

const sampleCalls: SampleCall[] = [
  {
    id: "tune-up",
    label: "Tune-up",
    summary: "Books a routine visit",
    lines: [
      { speaker: "caller", text: "Hi, I'd like to get my furnace checked." },
      {
        speaker: "agent",
        text: "Happy to help. I have Thursday at 10 or Friday at 2. Which suits you?",
      },
      { speaker: "caller", text: "Thursday at 10 works." },
    ],
    outcome: "Visit booked",
    details: "Furnace tune-up, Thursday, 10 AM",
  },
  {
    id: "no-heat",
    label: "No heat",
    summary: "Flags it for your on-call technician",
    lines: [
      {
        speaker: "caller",
        text: "Our furnace died and we have a baby in the house.",
      },
      {
        speaker: "agent",
        text: "I'm sorry, that's a hard night. What's the best number for our on-call technician to reach you?",
      },
      { speaker: "caller", text: "This one, 614 555 0142." },
    ],
    outcome: "Marked urgent",
    details: "No heat, baby at home, for the on-call technician",
  },
  {
    id: "gas-smell",
    label: "Gas smell",
    summary: "Sends everyone outside to call 911",
    lines: [
      { speaker: "caller", text: "I smell gas near the furnace." },
      {
        speaker: "agent",
        text: "Please get everyone outside now. Once you're out, call 911 and your gas company.",
      },
      { speaker: "caller", text: "Okay, we're going." },
    ],
    outcome: "Safety first",
    details: "Sent outside to call 911 before any other question",
  },
];

const steps = {
  title: "From first message to real calls",
  intro:
    "You hear it work before it touches your phone line, and you see what it caught before you pay.",
  items: [
    {
      title: "You send me your website",
      description:
        "I build an agent for your company and train it on your repairs, the towns you cover, your hours and how you handle emergencies.",
    },
    {
      title: "You talk to it",
      description:
        "I send you a private page where you can talk to it in your browser. Try to trip it up. Nothing changes on your phone yet.",
    },
    {
      title: "It takes your missed calls for 7 days, free",
      description:
        "You keep your number and forward only the calls nobody picks up. I read every call each day and fix any wrong answer.",
    },
    {
      title: "You see what it caught, then decide",
      description:
        "You get one page with every call it answered and every visit it booked. Pick a plan, or stop and owe nothing.",
    },
  ],
};

const questions = {
  title: "Questions owners ask",
  items: [
    {
      question: "Do I need a new phone number or a new phone system?",
      answer:
        "No. Customers call the number they already have, and your team picks up as usual. Your phone company forwards the calls nobody answers to the agent. Its own voicemail has to be off, or it picks up first. I walk you through it.",
    },
    {
      question: "Will callers know it is an AI?",
      answer:
        "It talks in a natural voice and gets on with helping. If a caller asks, it tells the truth. It never claims to be a person.",
    },
    {
      question: "What happens when a call is an emergency?",
      answer:
        "It marks the call urgent and takes the best number for your on-call technician to ring back. Before the trial, you and I agree how those calls reach that person. If someone smells gas, it sends them outside to call 911 and the gas company first.",
    },
    {
      question: "Which calendar does it book into?",
      answer:
        "Google Calendar. It offers only the times you have open. If you use something else, tell me and I will check it before the trial. Booking is part of the free trial and the Full plan.",
    },
    {
      question: "What if I go over my minutes?",
      answer:
        "On a monthly plan it keeps answering, and extra minutes cost $1 each on Starter or $0.50 each on Full. The free trial stops at 100 minutes, so it can never turn into a bill.",
    },
    {
      question: "Are the calls recorded?",
      answer:
        "Some US states need everyone on a call to agree to a recording. I check your state before the trial and set the greeting to tell callers when a call is recorded.",
    },
    {
      question: "How do I stop?",
      answer:
        "Turn off the call forwarding and your phone works the way it did before. There is no contract, so you can stop any month.",
    },
  ],
};

const preview = {
  name: "Missed calls for HVAC companies",
  rows: [
    {
      label: "The problem",
      text: "A homeowner with no heat calls after hours. Nobody picks up, so they call the next company.",
    },
    {
      label: "What I run",
      text: "An AI phone agent that answers those calls, takes the job details and flags the urgent ones.",
    },
    {
      label: "The price",
      text: "Free for 7 days, then from $249 a month.",
    },
  ],
};

export const missedCallService = {
  href: "/services/missed-calls",
  title: "I answer the calls your HVAC company misses.",
  summary:
    "When nobody can pick up, an AI phone agent I set up for your company answers. It finds out what's wrong, takes the name, number and address, books routine visits and flags the urgent ones.",
  points: [
    "You keep your number. Only the calls you miss go to the agent.",
    "It never makes up a price or promises an arrival time.",
    "You try one built for your company before you pay anything.",
  ],
  preview,
  sampleCalls,
  steps,
  questions,
  pricing: {
    title: "Try it free, then pick a plan.",
    terms: "No setup fee and no contract. Stop any month.",
    includedTitle: "Both monthly plans include",
    plans,
    included,
  },
} as const;
