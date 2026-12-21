"use client";

import { useState } from "react";
import { DemoFrame } from "@/components/demos/demo-frame";
import { Button } from "@/components/ui/button";

const fields = [
  { label: "Name", value: "Sam Rahman" },
  { label: "Phone", value: "01700 000000" },
  { label: "Address", value: "12 Lake Road, Dhaka" },
];

export function OrderFormDemo() {
  const [presses, setPresses] = useState(0);
  const ordersCreated = Math.min(presses, 1);

  return (
    <DemoFrame title="Checkout">
      <dl className="mt-4 divide-y border-y">
        {fields.map((field) => (
          <div key={field.label} className="grid grid-cols-[5rem_1fr] py-2.5">
            <dt className="text-muted-foreground">{field.label}</dt>
            <dd className="font-medium">{field.value}</dd>
          </div>
        ))}
      </dl>

      <Button
        size="lg"
        className="mt-5 w-full"
        onClick={() => setPresses((count) => count + 1)}
      >
        Place order
      </Button>

      <p
        aria-live="polite"
        className="mt-3 flex justify-between gap-4 text-sm tabular-nums"
      >
        <span className="text-muted-foreground">
          {presses === 0 ? "Press it as often as you like" : "Pressed"}{" "}
          {presses > 0 && presses}
        </span>
        <span className="font-semibold">Orders created {ordersCreated}</span>
      </p>
    </DemoFrame>
  );
}
