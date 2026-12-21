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

export const missedCallService = {
  title: "I answer the calls your HVAC company misses.",
  summary:
    "When nobody can pick up, an AI phone agent I set up for your company answers. It finds out what's wrong, takes the name, number and address, books routine visits and flags the urgent ones.",
  points: [
    "You keep your number. Only the calls you miss go to the agent.",
    "It never makes up a price or promises an arrival time.",
    "You try one built for your company before you pay anything.",
  ],
  sampleCalls,
} as const;
