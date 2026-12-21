import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { DictationDemo } from "@/components/demos/dictation-demo";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { type Product, products } from "@/data/products";

function ProductFeature({ product }: { product: Product }) {
  return (
    <li
      id={product.id}
      className="grid scroll-mt-20 items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20"
    >
      <div>
        <h3 className="text-3xl font-bold tracking-tight md:text-5xl">
          {product.name}
        </h3>
        <p className="mt-4 max-w-[52ch] text-lg leading-relaxed">
          {product.summary}
        </p>
        <p className="mt-3 text-muted-foreground">{product.audience}</p>

        <Button size="lg" className="mt-8" asChild>
          <Link href={product.href}>
            How it works and the downloads
            <ArrowRight data-icon="inline-end" />
          </Link>
        </Button>
      </div>

      <DictationDemo />
    </li>
  );
}

export function Products() {
  return (
    <Section id="products" className="bg-panel">
      <h2 className="section-title">Products</h2>
      <p className="mt-4 max-w-[55ch] text-lg text-muted-foreground">
        Alongside the job, I build one product, free for everyone.
      </p>

      <ul className="mt-10 md:mt-14">
        {products.map((product) => (
          <ProductFeature key={product.id} product={product} />
        ))}
      </ul>
    </Section>
  );
}
