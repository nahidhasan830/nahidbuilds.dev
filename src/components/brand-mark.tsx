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
        "flex min-h-11 items-center gap-2.5 font-heading text-lg font-bold tracking-tight",
        className,
      )}
      aria-label={`${siteConfig.name}, home`}
      onClick={onClick}
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-8">
        <rect width="32" height="32" rx="9" className="fill-field" />
        <path
          d="M10 23V9l12 14V9"
          className="fill-none stroke-deep"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {siteConfig.name}
    </Link>
  );
}
