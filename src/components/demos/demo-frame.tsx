import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type DemoFrameProps = {
  title: string;
  note?: string;
  className?: string;
  children: ReactNode;
};

export function DemoFrame({
  title,
  note = "Sample data",
  className,
  children,
}: DemoFrameProps) {
  return (
    <div className={cn("on-paper rounded-3xl p-5 sm:p-6", className)}>
      <p className="flex items-baseline justify-between gap-4 text-sm">
        <span className="font-semibold">{title}</span>
        <span className="text-muted-foreground">{note}</span>
      </p>
      {children}
    </div>
  );
}
