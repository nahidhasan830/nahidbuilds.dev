export type StepPhase = "customer" | "agent" | "handover" | "team";

export interface Step {
  phase: StepPhase;
  title: string;
  detail: string;
}

export interface ChatLine {
  phase: StepPhase;
  time: string;
  speaker: string;
  text: string;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  listPrice: string;
  audience: string;
  conversations: string;
  channels: string;
  lead: string;
  features: readonly { text: string; testing?: boolean }[];
  suggested?: boolean;
}

export const talkswarm = {
  name: "Talkswarm",
  promise:
    "Every enquiry answered in 15 seconds, even at 2\u00a0a.m. Your team wakes up to meetings, not missed leads.",
  intro:
    "A buyer who writes at 2\u00a0a.m. has likely written to your competitors too. Talkswarm makes sure you answer first: in your tone, from your own listings and prices. It asks what your team would ask first and hands over the ones ready to talk. I build it on your business, you try it before you pay, and I run it for you.",

  plan: [
    { label: "First reply", value: "~15 s" },
    { label: "Hours covered", value: "24 / 7" },
    { label: "Free trial", value: "14 days" },
    { label: "From", value: "$290 / mo" },
  ],

  chat: [
    {
      phase: "customer",
      time: "02:14:07",
      speaker: "Customer",
      text: "Hi, is the 2 bedroom in JVC still available?",
    },
    {
      phase: "agent",
      time: "02:14:22",
      speaker: "Talkswarm",
      text: "Yes, it is. Are you looking to live in it or to rent it out?",
    },
    {
      phase: "customer",
      time: "02:15:01",
      speaker: "Customer",
      text: "To live in. Can I see it this week?",
    },
    {
      phase: "agent",
      time: "02:15:16",
      speaker: "Talkswarm",
      text: "Of course. Thursday at 5 pm or Saturday at 11 am?",
    },
    {
      phase: "customer",
      time: "02:15:40",
      speaker: "Customer",
      text: "Saturday works.",
    },
    {
      phase: "handover",
      time: "02:15:52",
      speaker: "To your team",
      text: "Viewing request for Saturday, 11 am, with the answers so far.",
    },
  ] satisfies ChatLine[],

  day: {
    officeOpen: 9,
    officeClose: 18,
    enquiries: ["01:30", "07:45", "12:10", "19:20", "22:55"],
    note: "Example day with office hours from 9 to 6. Four of these five enquiries arrive while the office is closed. With Talkswarm, each one gets a reply in about 15 seconds.",
  },

  steps: [
    {
      phase: "customer",
      title: "A customer writes to you",
      detail:
        "On WhatsApp, Instagram, Messenger or your website chat, at any hour.",
    },
    {
      phase: "agent",
      title: "It replies like one of your team would",
      detail:
        "After a short pause, about 15 seconds, as if someone read the message and typed an answer. Not an instant reply that feels like a bot, and not one hours later that feels like nobody is there. In your tone, from your own listings, prices and answers.",
    },
    {
      phase: "agent",
      title: "It asks what your team would ask first",
      detail:
        "What they need, their budget and their timing. For a real estate agency: the area, the budget and the move-in date.",
    },
    {
      phase: "agent",
      title: "It books the next step",
      detail: "A viewing or a call, passed to your team as a request.",
    },
    {
      phase: "handover",
      title: "Handover to your team",
      detail:
        "Your team is alerted and gets the conversation with every answer already collected.",
    },
    {
      phase: "team",
      title: "Your team closes the deal",
      detail:
        "The customers and the deals stay with your team. Nobody is replaced.",
    },
  ] satisfies Step[],

  included: [
    "**Built on your own business**: your listings or services, your prices, your tone, your opening hours.",
    "**Set up and run by me.** There is no software for your team to learn.",
    "**A report of what it handled**: the conversations it answered and the ones it passed to your team.",
    "**It never claims to be human.** If a customer sincerely asks, it says so in one line and offers a colleague.",
  ],

  plans: [
    {
      id: "starter",
      name: "Starter",
      price: "$290",
      listPrice: "$390",
      audience: "One busy channel, covered at every hour.",
      conversations: "200",
      channels: "1 channel: WhatsApp or Instagram",
      lead: "Included:",
      features: [
        { text: "Replies in about 15 seconds, day and night" },
        { text: "Answers from your own listings and prices" },
        { text: "Hands ready customers to the person you name" },
      ],
    },
    {
      id: "growth",
      name: "Growth",
      price: "$490",
      listPrice: "$690",
      audience: "Every chat channel, with viewings booked for you.",
      conversations: "500",
      channels: "4 channels: WhatsApp, Instagram, Messenger, website chat",
      lead: "Everything in Starter, plus:",
      features: [
        { text: "Viewings and calls booked into your calendar" },
        { text: "A report every Monday" },
        { text: "Instant reply to your ad leads", testing: true },
      ],
      suggested: true,
    },
    {
      id: "pro",
      name: "Pro",
      price: "$890",
      listPrice: "$1,190",
      audience: "For brokerages with a large flow of leads.",
      conversations: "1,500",
      channels: "4 channels: WhatsApp, Instagram, Messenger, website chat",
      lead: "Everything in Growth, plus:",
      features: [
        {
          text: "Follow-up of older leads who agreed to hear from you",
          testing: true,
        },
        { text: "Replies in your customers' languages", testing: true },
        { text: "A 15 minute review with me every month" },
        { text: "Your changes made first" },
      ],
    },
  ] satisfies Plan[],

  terms: [
    { label: "Free trial", value: "14 days" },
    { label: "Setup fee", value: "$0" },
    { label: "Extra conversations", value: "$1 each" },
    { label: "Pay 6 months ahead", value: "1 month free" },
  ],

  start: [
    "**First, a demo.** I build the agent on your own business and you chat with it before we talk about money.",
    "**Then a 14-day free trial** on your real enquiries.",
    "**Then the plan that fits**, paid monthly, for the agent, the running and the reports.",
  ],

  owner:
    "I am Nahid Hasan, a software engineer with 4+ years of building analytics software used at about 2,000 sites. I also built the system my own shop runs on, with an AI assistant working inside it. I set up and run Talkswarm myself.",
} as const;
