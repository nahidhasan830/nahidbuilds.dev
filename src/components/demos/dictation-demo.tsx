"use client";

import { Mic } from "lucide-react";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { DemoFrame } from "@/components/demos/demo-frame";
import { verba } from "@/data/verba";
import { cn } from "@/lib/utils";

const TYPING_DELAY = 1200;
const barHeights = [
  30, 55, 80, 45, 95, 60, 35, 75, 100, 50, 85, 40, 65, 90, 55, 30, 70, 45,
];

type Stage = "idle" | "listening" | "typing" | "done";

const hints: Record<Stage, string> = {
  idle: "Hold the button, then let go",
  listening: "Listening. Let go when you are done",
  typing: "Cleaning up",
  done: "Typed about a second later",
};

function isPressKey(event: KeyboardEvent) {
  return event.key === " " || event.key === "Enter";
}

export function DictationDemo({ className }: { className?: string }) {
  const [stage, setStage] = useState<Stage>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const startListening = () => {
    clearTimeout(timer.current);
    setStage("listening");
  };

  const finishSpeaking = () => {
    setStage("typing");
    timer.current = setTimeout(() => setStage("done"), TYPING_DELAY);
  };

  const stopListening = () => {
    if (stage === "listening") finishSpeaking();
  };

  return (
    <DemoFrame
      title="Try it"
      note="Simulated, no mic used"
      className={className}
    >
      <p className="mt-5 text-sm text-muted-foreground">You say</p>
      <p className="mt-1">{verba.spokenExample}</p>

      <div className="mt-6 flex items-center gap-4">
        <button
          type="button"
          aria-label="Hold to talk"
          onPointerDown={startListening}
          onPointerUp={stopListening}
          onPointerLeave={stopListening}
          onPointerCancel={stopListening}
          onContextMenu={(event) => event.preventDefault()}
          onKeyDown={(event) => {
            if (!isPressKey(event)) return;
            event.preventDefault();
            if (!event.repeat) startListening();
          }}
          onKeyUp={(event) => {
            if (isPressKey(event)) stopListening();
          }}
          onBlur={stopListening}
          onClick={(event) => {
            if (event.detail === 0) finishSpeaking();
          }}
          className={cn(
            "flex size-16 shrink-0 touch-none items-center justify-center rounded-full transition-[scale,background-color] duration-150 select-none",
            stage === "listening"
              ? "scale-95 bg-field text-deep"
              : "bg-deep text-paper",
          )}
        >
          <Mic className="size-6" />
        </button>

        <div aria-hidden="true" className="flex h-12 flex-1 items-center gap-1">
          {barHeights.map((height, index) => (
            <span
              key={`${index}-${height}`}
              className={cn(
                "flex-1 rounded-full bg-foreground",
                stage === "listening" ? "voice-bar" : "scale-y-15 opacity-40",
              )}
              style={{
                height: `${height}%`,
                animationDelay: `${index * -130}ms`,
              }}
            />
          ))}
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{hints[stage]}</p>

      <div className="mt-6 rounded-2xl bg-panel p-4">
        <p className="text-sm text-muted-foreground">Verba types</p>
        <p
          aria-live="polite"
          className={cn(
            "mt-1 min-h-[4.5rem] font-medium transition-opacity duration-300",
            (stage === "listening" || stage === "typing") && "opacity-0",
          )}
        >
          {verba.typedExample}
        </p>
      </div>
    </DemoFrame>
  );
}
