"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useActiveSection } from "@/components/active-section-context";
import { BrandMark } from "@/components/brand-mark";
import { CommandPalette } from "@/components/command-palette";
import { SocialLinks } from "@/components/social-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { visibleNavItems } from "@/data/site";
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

function LiveLamp({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("signal-plan-lamp size-2 bg-signal-green", className)}
    />
  );
}

export function Nav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const previousPathname = useRef(pathname);
  const isActive = useIsActive();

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
      <header className="fixed inset-x-0 top-0 z-50 h-14 border-b border-foreground bg-background">
        <nav className="page-container flex h-full items-center justify-between">
          <BrandMark />

          <div className="hidden items-center gap-2 md:flex">
            <ul className="flex items-center">
              {visibleNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex h-14 items-center gap-2 px-3 text-sm font-semibold transition-colors duration-150 hover:bg-muted",
                      isActive(item.href) &&
                        "bg-foreground text-background hover:bg-foreground",
                    )}
                  >
                    {item.live && <LiveLamp />}
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <CommandPalette />
            <ThemeToggle className="size-9" />
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </nav>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-50 flex flex-col bg-background transition-all duration-300 md:hidden",
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none",
        )}
        aria-hidden={!isOpen}
      >
        <div className="page-container flex h-14 items-center justify-between border-b border-foreground">
          <BrandMark onClick={() => setIsOpen(false)} />

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
            >
              <X />
            </Button>
          </div>
        </div>

        <nav className="page-container flex flex-1 items-center">
          <ul className="flex flex-col items-start gap-2">
            {visibleNavItems.map((item, index) => (
              <li
                key={item.href}
                className={cn(
                  "transition-all duration-300",
                  isOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4",
                )}
                style={{ transitionDelay: isOpen ? `${index * 50}ms` : "0ms" }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-4 px-3 py-1 text-5xl font-black tracking-tight",
                    isActive(item.href) && "bg-foreground text-background",
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {item.live && <LiveLamp className="size-3" />}
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className={cn(
            "page-container flex gap-2 pb-12 transition-all duration-300",
            isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
          )}
          style={{
            transitionDelay: isOpen
              ? `${visibleNavItems.length * 50 + 50}ms`
              : "0ms",
          }}
        >
          <SocialLinks iconSize="size-5" onAction={() => setIsOpen(false)} />
        </div>
      </div>
    </>
  );
}
