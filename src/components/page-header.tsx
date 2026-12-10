import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  description: ReactNode;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="mb-12">
      <h1 className="text-5xl leading-[0.95] font-black tracking-[-0.03em] md:text-6xl">
        {title}
      </h1>
      <div className="mt-4 text-muted-foreground">{description}</div>
      <div aria-hidden="true" className="mt-8 flex h-2">
        <span className="flex-1 bg-signal-green" />
        <span className="w-6 bg-signal-amber" />
        <span className="w-16 bg-signal-red" />
      </div>
    </header>
  );
}
