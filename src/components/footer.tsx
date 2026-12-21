import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { ContactForm } from "@/components/contact-form";
import { SocialLinks } from "@/components/social-links";
import { siteConfig, visibleNavItems } from "@/data/site";

export function Footer() {
  return (
    <footer className="on-deep">
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="page-container grid scroll-mt-16 gap-10 py-16 md:py-28 lg:grid-cols-2 lg:gap-20"
      >
        <div>
          <h2 id="contact-title" className="section-title max-w-[14ch]">
            Have a question or a project in mind?
          </h2>
          <p className="mt-5 max-w-[45ch] text-lg text-muted-foreground">
            Write it here. It goes straight to my inbox, and I will get back to
            you as soon as I can.
          </p>
        </div>

        <div className="on-paper rounded-3xl p-5 sm:p-8">
          <ContactForm />
        </div>
      </section>

      <div className="page-container">
        <div className="flex flex-col gap-6 border-t py-8 lg:flex-row lg:items-center lg:justify-between">
          <BrandMark />

          <nav
            aria-label="Footer"
            className="-mx-3 flex flex-wrap text-sm font-medium"
          >
            {visibleNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex min-h-11 items-center px-3 hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="-ml-3 flex items-center gap-4 lg:ml-0">
            <SocialLinks />
            <p className="text-sm text-muted-foreground">
              {new Date().getFullYear()} {siteConfig.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
