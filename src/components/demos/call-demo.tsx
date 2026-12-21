"use client";

import {
  CalendarCheck,
  Check,
  Flame,
  type LucideIcon,
  Phone,
  TriangleAlert,
} from "lucide-react";
import { useState } from "react";
import { missedCallService, type SampleCall } from "@/data/services";
import { cn } from "@/lib/utils";

const { sampleCalls } = missedCallService;

const callIcons: Record<SampleCall["id"], LucideIcon> = {
  "tune-up": CalendarCheck,
  "no-heat": Flame,
  "gas-smell": TriangleAlert,
};

const voiceBars = [
  14, 24, 36, 20, 40, 28, 16, 32, 22, 38, 18, 26, 34, 20, 40, 24, 30, 16, 36,
  22,
].map((height, position) => ({
  id: `bar-${position}`,
  height,
  delay: `-${(position * 173) % 700}ms`,
}));

export function CallDemo() {
  const [selectedCall, setSelectedCall] = useState(sampleCalls[0]);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_22.5rem_1fr]">
      <div>
        <h3 className="text-2xl font-bold tracking-tight">1. Pick a call</h3>
        <div className="mt-4 grid gap-3">
          {sampleCalls.map((call) => {
            const isSelected = call.id === selectedCall.id;
            const Icon = callIcons[call.id];

            return (
              <button
                key={call.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCall(call)}
                className={cn(
                  "flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-deep px-5 py-4 text-left transition-colors duration-150",
                  isSelected ? "bg-deep text-paper" : "hover:bg-muted",
                )}
              >
                <Icon aria-hidden="true" className="size-5 shrink-0" />
                <span>
                  <span className="block text-lg leading-snug font-semibold">
                    {call.label}
                  </span>
                  <span className="block leading-snug">{call.summary}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto w-full max-w-90 rounded-[3.25rem] bg-deep p-3">
        <div className="on-paper flex min-h-[33rem] flex-col gap-5 rounded-[2.5rem] px-4 pt-7 pb-6">
          <div className="text-center">
            <span className="relative mx-auto grid size-15 place-items-center">
              <span
                aria-hidden="true"
                className="absolute inset-2 animate-ping rounded-full bg-field"
              />
              <span className="relative grid size-full place-items-center rounded-full bg-field text-deep">
                <Phone aria-hidden="true" className="size-6" />
              </span>
            </span>
            <p className="mt-4 font-heading text-2xl leading-tight font-bold tracking-tight">
              Your agent picked up
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Sample call, made-up company
            </p>
          </div>

          <div
            aria-hidden="true"
            className="flex h-10 items-center justify-center gap-1"
          >
            {voiceBars.map((bar) => (
              <span
                key={bar.id}
                className="voice-bar w-1 rounded-full bg-deep"
                style={{ height: bar.height, animationDelay: bar.delay }}
              />
            ))}
          </div>

          <ol aria-live="polite" className="space-y-2.5">
            {selectedCall.lines.map((line) => (
              <li
                key={line.text}
                className={cn(
                  "w-fit max-w-[85%] rounded-2xl px-4 py-2.5 leading-snug",
                  line.speaker === "agent"
                    ? "ml-auto rounded-br-sm bg-deep text-paper"
                    : "rounded-bl-sm bg-panel",
                )}
              >
                <span className="sr-only">
                  {line.speaker === "agent" ? "Agent: " : "Caller: "}
                </span>
                {line.text}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-bold tracking-tight">
          2. See what your team gets
        </h3>
        <div aria-live="polite" className="on-paper mt-4 rounded-3xl p-6">
          <span className="grid size-11 place-items-center rounded-xl bg-deep text-paper">
            <Check aria-hidden="true" className="size-6" />
          </span>
          <p className="mt-4 font-heading text-3xl leading-none font-bold tracking-tight">
            {selectedCall.outcome}
          </p>
          <p className="mt-3 min-h-12">{selectedCall.details}</p>
        </div>
      </div>
    </div>
  );
}
