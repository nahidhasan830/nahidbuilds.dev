import { Check } from "lucide-react";
import { DemoFrame } from "@/components/demos/demo-frame";

const answer = [
  { label: "With the courier", value: "42" },
  { label: "Delivered", value: "118" },
  { label: "Returned", value: "9" },
];

export function LiveAnswer() {
  return (
    <DemoFrame title="Asking the live data">
      <p className="mt-5 ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-deep px-4 py-2.5 text-paper">
        How did last week's parcels go?
      </p>
      <p className="mt-5 flex items-center gap-2.5 text-muted-foreground">
        <Check className="size-4 text-done" />
        Read delivery results
      </p>
      <dl className="mt-3 divide-y border-y tabular-nums">
        {answer.map((row) => (
          <div key={row.label} className="flex justify-between py-2.5">
            <dt>{row.label}</dt>
            <dd className="font-semibold">{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-muted-foreground">
        No names, phone numbers or addresses ever leave the server.
      </p>
    </DemoFrame>
  );
}
