import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { ContactButton } from "@/components/contact-button";
import { SocialLinks } from "@/components/social-links";
import { siteConfig, visibleNavItems } from "@/data/site";

export function Footer() {
  return (
    <footer>
      <section className="bg-signal-amber text-ink [--ring:var(--ink)]">
        <div className="page-container py-16 md:py-24">
          <h2 className="max-w-[16ch] text-4xl leading-[0.95] font-black tracking-tight md:text-6xl">
            Have a question or a project in mind?
          </h2>
          <ContactButton className="mt-8 bg-ink text-sheet hover:bg-ink/85" />
        </div>
      </section>

      <div className="page-container flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <BrandMark />

        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold"
        >
          {visibleNavItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <SocialLinks />
          <p className="readout text-xs text-muted-foreground">
            {new Date().getFullYear()} {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
