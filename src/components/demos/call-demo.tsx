"use client";

import { useState } from "react";
import { DemoFrame } from "@/components/demos/demo-frame";
import { Button } from "@/components/ui/button";
import { missedCallService } from "@/data/services";
import { cn } from "@/lib/utils";

const { sampleCalls } = missedCallService;

export function CallDemo() {
  const [selectedCall, setSelectedCall] = useState(sampleCalls[0]);

  return (
    <DemoFrame title="Pick a call" note="Sample calls" className="bg-panel">
      <div className="mt-5 grid grid-cols-3 gap-2">
        {sampleCalls.map((call) => {
          const isSelected = call.id === selectedCall.id;

          return (
            <Button
              key={call.id}
              size="lg"
              variant={isSelected ? "default" : "outline"}
              className="px-2 text-sm sm:text-base"
              aria-pressed={isSelected}
              onClick={() => setSelectedCall(call)}
            >
              {call.label}
            </Button>
          );
        })}
      </div>

      <div aria-live="polite">
        <ol className="mt-6 space-y-3 sm:min-h-60">
          {selectedCall.lines.map((line) => (
            <li
              key={line.text}
              className={cn(
                "w-fit max-w-[85%] rounded-2xl px-4 py-2.5",
                line.speaker === "agent"
                  ? "ml-auto rounded-br-sm bg-deep text-paper"
                  : "rounded-bl-sm bg-background",
              )}
            >
              <span className="sr-only">
                {line.speaker === "agent" ? "Agent: " : "Caller: "}
              </span>
              {line.text}
            </li>
          ))}
        </ol>

        <div className="mt-6 border-t pt-4">
          <p className="text-sm text-muted-foreground">What your team sees</p>
          <p className="mt-1 font-semibold">{selectedCall.outcome}</p>
          <p>{selectedCall.details}</p>
        </div>
      </div>
    </DemoFrame>
  );
}
