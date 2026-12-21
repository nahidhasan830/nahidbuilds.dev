import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  description: ReactNode;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="on-field pt-16">
      <div className="page-container py-12 md:py-20">
        <h1 className="page-title">{title}</h1>
        <div className="mt-5 text-lg">{description}</div>
      </div>
    </header>
  );
}
