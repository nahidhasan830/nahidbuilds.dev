import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { type Product, products } from "@/data/products";
import { formatDuration, formatRange } from "@/lib/dates";
import { cn } from "@/lib/utils";

function ProductPhase({ product }: { product: Product }) {
  const isActive = product.endDate === null;

  return (
    <li
      id={product.id}
      className="group grid scroll-mt-14 gap-x-8 border-t border-foreground pt-8 md:grid-cols-[13rem_1fr]"
    >
      <h3 className="text-2xl font-extrabold tracking-tight decoration-4 underline-offset-8 group-target:underline md:col-start-2 md:text-3xl">
        {product.name}
      </h3>

      <div className="mt-2 flex flex-wrap items-center gap-x-3 text-sm md:col-start-1 md:row-span-2 md:row-start-1 md:mt-0 md:block md:text-right">
        <p className="readout font-semibold">
          {formatRange(product.startDate, product.endDate)}
        </p>
        <p className="readout text-muted-foreground">
          {formatDuration(product.startDate, product.endDate)}
        </p>
        <p className="flex items-center gap-2 md:mt-2 md:justify-end">
          <span
            aria-hidden="true"
            className={cn(
              "size-2.5",
              isActive ? "bg-signal-green" : "bg-signal-red",
            )}
          />
          {isActive ? "Active" : "Ended"}
        </p>
      </div>

      <div className="mt-3 md:col-start-2 md:mt-2">
        <p className="max-w-[65ch] leading-relaxed">{product.summary}</p>
        <p className="mt-2 max-w-[65ch] text-sm text-muted-foreground">
          {product.audience}
        </p>

        <Button size="lg" className="mt-6 h-11 px-5 text-base" asChild>
          <Link href={product.href}>
            How it works and the downloads
            <ArrowRight data-icon="inline-end" />
          </Link>
        </Button>
      </div>
    </li>
  );
}

export function Products() {
  return (
    <Section id="products" className="border-t border-foreground">
      <h2 className="text-4xl font-black tracking-tight md:text-5xl">
        Products
      </h2>
      <p className="mt-3 max-w-[60ch] text-lg text-muted-foreground">
        Alongside the job, I build one product, free for everyone.
      </p>

      <ul className="mt-10">
        {products.map((product) => (
          <ProductPhase key={product.id} product={product} />
        ))}
      </ul>
    </Section>
  );
}
