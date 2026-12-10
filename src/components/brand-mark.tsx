import Link from "next/link";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  onClick?: () => void;
};

export function BrandMark({ className, onClick }: BrandMarkProps) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2.5 text-lg font-extrabold tracking-tight",
        className,
      )}
      aria-label={`${siteConfig.name}, home`}
      onClick={onClick}
    >
      <span aria-hidden="true" className="flex flex-col gap-0.5 bg-ink p-0.5">
        <span className="size-1.5 rounded-full bg-signal-red" />
        <span className="size-1.5 rounded-full bg-signal-amber" />
        <span className="size-1.5 rounded-full bg-signal-green" />
      </span>
      {siteConfig.name}
    </Link>
  );
}
