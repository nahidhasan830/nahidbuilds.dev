export type SamplePhase = "you" | "verba";

export interface SampleLine {
  phase: SamplePhase;
  time: string;
  speaker: string;
  text?: readonly string[];
}

export interface Sample {
  title: string;
  note: string;
  lines: readonly SampleLine[];
}

export interface Engine {
  id: string;
  name: string;
  seconds: number;
  readout: string;
}

export interface Download {
  id: string;
  platform: string;
  how: string;
  requirement: string;
  href?: string;
  alternate?: { label: string; href: string };
  unavailable?: string;
}

const updatesUrl = "https://verba-updates.milufiles.workers.dev";
const windowsUrl =
  "https://pub-c0c0a75ff0bf4e53be538ba73581f2b3.r2.dev/windows";

const smartSample: Sample = {
  title: "Example dictation",
  note: "Smart engine",
  lines: [
    {
      phase: "you",
      time: "0.0 s",
      speaker: "You hold the key and say",
      text: [
        "\u201cuh so the meeting is on, on january fifth at three thirty pm, send the invite to sam at example dot com\u201d",
      ],
    },
    { phase: "you", time: "6.8 s", speaker: "You let go" },
    {
      phase: "verba",
      time: "8.0 s",
      speaker: "Verba types",
      text: [
        "So the meeting is on January 5th at 3:30 PM. Send the invite to sam@example.com.",
      ],
    },
  ],
};

const commandSample: Sample = {
  title: "Example command",
  note: "Nothing selected",
  lines: [
    {
      phase: "you",
      time: "0.0 s",
      speaker: "You say, in Command",
      text: ["\u201cwrite a sick-day email to Alex\u201d"],
    },
    { phase: "you", time: "2.4 s", speaker: "You let go" },
    {
      phase: "verba",
      time: "4.2 s",
      speaker: "Verba types",
      text: [
        "Hi Alex,",
        "I'm not feeling well today, so I'm taking a sick day. I'll catch up on anything urgent tomorrow.",
        "Best, Nahid",
      ],
    },
  ],
};

const engines: Engine[] = [
  { id: "basic", name: "Basic", seconds: 0.33, readout: "~0.3 s" },
  { id: "smart", name: "Smart", seconds: 1.2, readout: "~1.2 s" },
  { id: "command", name: "Command", seconds: 1.75, readout: "~1.8 s" },
];

const downloads: Download[] = [
  {
    id: "mac",
    platform: "Mac",
    how: "Lives in the menu bar. Hold a key in any app, speak, let go.",
    requirement: "macOS on Apple silicon or Intel",
    href: `${updatesUrl}/updates/Verba.dmg`,
  },
  {
    id: "windows",
    platform: "Windows",
    how: "Lives in the tray. Hold a key in any app, speak, let go.",
    requirement: "Windows 10 or 11",
    href: `${windowsUrl}/Verba.exe`,
    alternate: { label: "ARM version", href: `${windowsUrl}/Verba-arm64.exe` },
  },
  {
    id: "android",
    platform: "Android",
    how: "A floating mic over any keyboard, plus a Verba keyboard if you want one.",
    requirement: "Android 9 or later",
    href: `${updatesUrl}/updates/Verba.apk`,
  },
  {
    id: "iphone",
    platform: "iPhone",
    how: "A Verba keyboard you can switch to in any app.",
    requirement: "iOS 18 or later",
    unavailable:
      "Not public yet. The app works, but I don't have an Apple developer certificate.",
  },
];

export const verba = {
  name: "Verba",
  promise: "Talk. It types.",
  intro:
    "Hold a key, speak, let go. Your words land wherever you are typing, in any app, about a second later. Verba is free for everyone: no plans, no trial, no card.",

  facts: [
    { label: "Price", value: "Free" },
    { label: "Basic engine", value: "~0.3 s" },
    { label: "Smart engine", value: "~1.2 s" },
    { label: "Languages", value: "59" },
  ],

  smartSample,
  commandSample,

  engines,
  engineAxisSeconds: 2,
  engineNote:
    "Time from the end of your speech to the text on screen, measured from Dhaka in December 2026. Smart is the default, and you can switch in Settings at any time.",
  engineDetails: [
    "**Basic** types exactly what it hears, and nothing else.",
    "**Smart** cleans up while it types. It takes about a second longer.",
    "**Command** needs the Smart engine: you say what you want, and Verba writes it.",
  ],

  fixes: [
    "**Fillers and repeats** are removed, so an \u201cuh\u201d or a word said twice never reaches the page.",
    "**Numbers, dates and email addresses** are written the way you would type them.",
    "**Your names and terms** go in the Dictionary once and come out spelled right.",
    "**59 languages**, picked once during setup. Bangla comes out in Bangla script, even with English words mixed in.",
  ],

  command:
    "Command turns speech into an instruction. Say what you need and Verba writes it. Select text first to change it: \u201cmake it shorter\u201d, \u201creply saying Thursday works\u201d, \u201ctranslate to Spanish\u201d.",

  downloads,
  downloadNote:
    "Sign in with Google once and start talking. There is nothing to configure and nothing to pay, now or later.",

  warningIntro:
    "Verba is safe, but I don't pay for a developer license, so Apple, Microsoft and Google can't vouch for it. You get past the warning once; updates install without it.",
  warnings: [
    "**Mac**: on \u201cApple could not verify Verba\u201d, click Done, then open System Settings, go to Privacy & Security, scroll down and click **Open Anyway**.",
    "**Windows**: on \u201cWindows protected your PC\u201d, click **More info**, then **Run anyway**.",
    "**Android**: allow installs from your browser when asked, then tap **Install anyway** on the Play Protect warning. If it says \u201cApp not installed\u201d, pause Play Protect, install, and turn it back on.",
  ],

  xiaomi:
    "Xiaomi, Redmi and POCO phones close Verba when you clear it from recent apps, and they don't let it start again on their own, so the floating mic stops. Turn on Verba in Settings, Apps, Manage apps, **Background autostart** once and it keeps running. Verba also shows you the way if it happens.",

  built: [
    "**Native on every platform**: Swift and SwiftUI on Mac and iPhone, Kotlin and Compose on Android, C# and WPF on Windows. No cross-platform framework.",
    "**Under 3 MB** to download on Mac and Android.",
    "**Streams while you speak**: the app opens a WebSocket when you press the key and sends audio as you talk, so nothing is left to upload when you let go.",
    "**Answered close to you**: a Cloudflare Worker placed in Singapore takes the stream. Measured from Dhaka, that cut the wait after speech from 0.56\u20130.61 s to 0.37\u20130.47 s.",
    "**Nothing heavy on your device**: recognition runs in the cloud, so there are no models to download, no fans and no battery drain.",
    "**Updates itself** on Mac and Windows.",
  ],

  privacy:
    "Audio is recorded only while you dictate. It goes over HTTPS to the Verba backend, which passes it to a third-party transcription provider and returns the text. The backend stores neither your audio nor your text.",
  privacyUrl: `${updatesUrl}/privacy`,

  owner:
    "I'm Nahid Hasan, a full-stack software engineer. I built Verba because I wanted dictation fast enough to replace typing. It is free, and I keep improving it.",
} as const;
