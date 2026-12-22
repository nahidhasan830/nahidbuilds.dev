import {
  Check,
  FileText,
  type LucideIcon,
  MessageCircle,
  PencilLine,
  Phone,
  Settings2,
  Wrench,
} from "lucide-react";
import { ContactButton } from "@/components/contact-button";
import { Section } from "@/components/ui/section";
import {
  type IncludedService,
  missedCallService,
  type ServicePlan,
} from "@/data/services";
import { cn } from "@/lib/utils";

const includedIcons: Record<IncludedService["id"], LucideIcon> = {
  setup: Settings2,
  maintenance: Wrench,
  support: MessageCircle,
  updates: PencilLine,
  number: Phone,
  report: FileText,
};

function PlanCard({ plan }: { plan: ServicePlan }) {
  return (
    <li
      className={cn(
        "rounded-3xl p-6 md:p-8",
        plan.highlighted ? "on-deep" : "on-paper",
      )}
    >
      <h3 className="text-xl font-bold tracking-tight">{plan.name}</h3>
      <p className="mt-4 flex items-baseline gap-2">
        <span className="font-heading text-6xl leading-none font-bold tracking-tight">
          {plan.price}
        </span>
        <span className="text-lg text-muted-foreground">{plan.period}</span>
      </p>
      <p className="mt-4 text-pretty text-muted-foreground lg:min-h-12">
        {plan.audience}
      </p>
      <ul className="mt-6 space-y-3 border-t pt-6">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <Check
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-primary"
            />
            {feature}
          </li>
        ))}
      </ul>
    </li>
  );
}

function IncludedItem({ item }: { item: IncludedService }) {
  const Icon = includedIcons[item.id];

  return (
    <li className="flex gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-deep text-paper">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <div>
        <h4 className="text-lg leading-tight font-bold">{item.title}</h4>
        <p className="mt-1 text-pretty">{item.description}</p>
      </div>
    </li>
  );
}

export function Pricing() {
  const { title, terms, includedTitle, plans, included } =
    missedCallService.pricing;

  return (
    <Section id="pricing" className="on-field">
      <h2 className="section-title">{title}</h2>
      <p className="mt-4 text-lg">{terms}</p>

      <ul className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard key={plan.name} plan={plan} />
        ))}
      </ul>

      <h3 className="mt-12 text-2xl font-bold tracking-tight">
        {includedTitle}
      </h3>
      <ul className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {included.map((item) => (
          <IncludedItem key={item.id} item={item} />
        ))}
      </ul>

      <ContactButton label="Start with a demo" className="mt-12" />
    </Section>
  );
}
