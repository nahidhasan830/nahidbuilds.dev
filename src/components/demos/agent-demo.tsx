"use client";

import { Check, CircleDashed, Loader2, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { DemoFrame } from "@/components/demos/demo-frame";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STEP_DURATION = 900;

const steps = [
  "Found 3 confirmed orders",
  "Checked each phone number's courier history",
  "Compared the cash amounts",
];

const orders = [
  { id: "#1042", city: "Dhaka", total: "$24" },
  { id: "#1043", city: "Sylhet", total: "$31" },
  { id: "#1045", city: "Khulna", total: "$18" },
];

type StepState = "done" | "running" | "waiting";

function StepIcon({ state }: { state: StepState }) {
  if (state === "done") return <Check className="size-4 text-done" />;
  if (state === "running") return <Loader2 className="size-4 animate-spin" />;
  return <CircleDashed className="size-4" />;
}

export function AgentDemo() {
  const [finishedSteps, setFinishedSteps] = useState(0);
  const [isBooked, setIsBooked] = useState(false);
  const isReady = finishedSteps === steps.length;

  useEffect(() => {
    if (isReady) return;

    const prefersStill = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersStill) {
      setFinishedSteps(steps.length);
      return;
    }

    const timer = setInterval(
      () => setFinishedSteps((count) => count + 1),
      STEP_DURATION,
    );
    return () => clearInterval(timer);
  }, [isReady]);

  const stateOf = (index: number): StepState => {
    if (index < finishedSteps) return "done";
    return index === finishedSteps ? "running" : "waiting";
  };

  const restart = () => {
    setIsBooked(false);
    setFinishedSteps(0);
  };

  return (
    <DemoFrame title="The agent inside my order system">
      <p className="mt-5 ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-deep px-4 py-2.5 text-paper">
        Book couriers for today's confirmed orders.
      </p>

      <ol className="mt-5 space-y-2.5">
        {steps.map((step, index) => {
          const state = stateOf(index);

          return (
            <li
              key={step}
              className={cn(
                "flex items-center gap-2.5 transition-colors duration-200",
                state !== "done" && "text-muted-foreground",
              )}
            >
              <StepIcon state={state} />
              {step}
            </li>
          );
        })}
      </ol>

      <ul className="mt-5 divide-y border-y tabular-nums">
        {orders.map((order) => (
          <li
            key={order.id}
            className="grid grid-cols-[4rem_1fr_3rem_5.5rem] items-center py-2.5"
          >
            <span className="font-semibold">{order.id}</span>
            <span>{order.city}</span>
            <span>{order.total}</span>
            <span
              className={cn(
                "text-right font-medium",
                isBooked ? "text-done" : "text-muted-foreground",
              )}
            >
              {isBooked ? "Booked" : "Confirmed"}
            </span>
          </li>
        ))}
      </ul>

      {isBooked ? (
        <Button
          size="lg"
          variant="outline"
          className="mt-5 w-full"
          onClick={restart}
        >
          <RotateCcw data-icon="inline-start" />
          Run it again
        </Button>
      ) : (
        <Button
          size="lg"
          className="mt-5 w-full"
          disabled={!isReady}
          onClick={() => setIsBooked(true)}
        >
          Book 3 parcels
        </Button>
      )}
      <p aria-live="polite" className="mt-3 text-sm text-muted-foreground">
        {isBooked
          ? "Booked, because you pressed it."
          : "The agent prepares the work. Only a person can press this button."}
      </p>
    </DemoFrame>
  );
}
