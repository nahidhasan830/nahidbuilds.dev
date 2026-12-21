"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useActiveSection } from "@/components/active-section-context";
import { BrandMark } from "@/components/brand-mark";
import { CommandPalette } from "@/components/command-palette";
import { useContactDialog } from "@/components/contact-dialog-context";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { siteConfig, visibleNavItems } from "@/data/site";
import { cn } from "@/lib/utils";

function useIsActive() {
  const pathname = usePathname();
  const { activeSection } = useActiveSection();

  return (href: string) => {
    const hashIndex = href.indexOf("#");
    if (hashIndex !== -1) {
      const hrefPath = href.slice(0, hashIndex) || "/";
      const hrefHash = href.slice(hashIndex + 1);
      return pathname === hrefPath && activeSection === hrefHash;
    }
    return pathname === href;
  };
}

function OpenForWorkDot({ className }: { className?: string }) {
  return (
    <span className={cn("relative size-2.5 shrink-0", className)}>
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-ping rounded-full bg-field"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-field"
      />
      <span className="sr-only">Open for work</span>
    </span>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const previousPathname = useRef(pathname);
  const isActive = useIsActive();
  const { openContactDialog } = useContactDialog();

  useEffect(() => {
    if (previousPathname.current !== pathname) {
      setIsOpen(false);
      previousPathname.current = pathname;
    }
  }, [pathname]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b bg-background">
        <nav className="page-container flex h-full items-center justify-between">
          <BrandMark />

          <ul className="hidden items-center gap-1 lg:flex">
            {visibleNavItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors duration-150 hover:bg-muted",
                    isActive(item.href) && "bg-muted",
                  )}
                >
                  {item.label}
                  {item.isOpenForWork && <OpenForWorkDot />}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-1 lg:flex">
            <CommandPalette />
            <ThemeToggle />
            <Button className="ml-2 h-10 px-4" onClick={openContactDialog}>
              Send a message
            </Button>
          </div>

          <div className="-mr-2 flex items-center lg:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col overflow-y-auto bg-background transition-[opacity,visibility] duration-200 lg:hidden",
          isOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="page-container flex-1 py-4">
          <ul>
            {visibleNavItems.map((item) => (
              <li key={item.href} className="border-b">
                <Link
                  href={item.href}
                  className="flex min-h-16 items-center justify-between font-heading text-3xl font-bold tracking-tight"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="flex items-center gap-4">
                    {item.label}
                    {item.isOpenForWork && (
                      <OpenForWorkDot className="size-3.5" />
                    )}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 text-muted-foreground"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="page-container grid gap-3 pt-4 pb-8">
          <Button
            size="lg"
            onClick={() => {
              setIsOpen(false);
              openContactDialog();
            }}
          >
            Send a message
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={siteConfig.resumeUrl} download>
              Download resume
            </a>
          </Button>
        </div>
      </div>
    </>
  );
}
