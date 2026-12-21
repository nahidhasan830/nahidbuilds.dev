import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type InfoListItem = {
  content: ReactNode;
};

export type InfoSection = {
  title: string;
  icon?: ElementType<{ className?: string }>;
  items?: InfoListItem[];
  body?: ReactNode;
};

type InfoSectionsProps = {
  sections: InfoSection[];
  listClassName?: string;
};

export function InfoSections({ sections, listClassName }: InfoSectionsProps) {
  return (
    <div className="page-container divide-y py-6 md:py-12">
      {sections.map((section) => {
        const Icon = section.icon;

        return (
          <section
            key={section.title}
            className="grid gap-x-16 gap-y-5 py-10 md:py-14 lg:grid-cols-[18rem_1fr]"
          >
            <h2 className="flex items-center gap-3 self-start text-3xl font-bold tracking-tight md:text-4xl">
              {Icon && <Icon className="size-7" />}
              {section.title}
            </h2>

            <div className="max-w-[65ch] text-lg leading-relaxed text-muted-foreground">
              {section.items && (
                <ul className={cn("space-y-4", listClassName)}>
                  {section.items.map((item, index) => (
                    <li key={`${section.title}-${index}`}>{item.content}</li>
                  ))}
                </ul>
              )}
              {section.body}
            </div>
          </section>
        );
      })}
    </div>
  );
}
