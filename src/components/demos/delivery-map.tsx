import { DemoFrame } from "@/components/demos/demo-frame";

const route = "M 40 172 H 160 Q 176 172 176 156 V 96 Q 176 80 192 80 H 330";
const roads =
  "M -80 -12 H 460 M -80 34 H 460 M -80 80 H 460 M -80 126 H 460 M -80 172 H 460 M -80 218 H 460 M -28 -100 V 310 M 40 -100 V 310 M 108 -100 V 310 M 176 -100 V 310 M 254 -100 V 310 M 330 -100 V 310 M 400 -100 V 310";
const deliveryStages = ["Booked", "Picked up", "On the way", "Delivered"];

export function DeliveryMap() {
  return (
    <DemoFrame title="Live parcel tracking" className="flex flex-col">
      <svg
        viewBox="0 0 380 210"
        role="img"
        aria-label="A courier moving along a street map from the shop to the customer"
        className="mt-4 w-full flex-1 rounded-2xl bg-panel"
      >
        <path d={roads} className="stroke-paper" strokeWidth="9" />
        <rect
          x="194"
          y="98"
          width="46"
          height="60"
          rx="6"
          className="fill-done/20"
        />
        <rect
          x="54"
          y="48"
          width="40"
          height="64"
          rx="6"
          className="fill-done/20"
        />
        <path
          d={route}
          className="fill-none stroke-deep"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="40" cy="172" r="8" className="fill-deep" />
        <circle
          cx="330"
          cy="80"
          r="9"
          className="fill-paper stroke-deep"
          strokeWidth="5"
        />
        <circle
          r="12"
          className="courier fill-field stroke-deep"
          strokeWidth="4"
        />
      </svg>

      <ol className="mt-4 grid grid-cols-4 gap-2 text-xs sm:text-sm">
        {deliveryStages.map((stage) => (
          <li key={stage} className="border-t-2 border-foreground pt-2">
            {stage}
          </li>
        ))}
      </ol>
    </DemoFrame>
  );
}
