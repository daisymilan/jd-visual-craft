"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/nav";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[65] transition-all duration-500",
        scrolled ? "py-3" : "py-6"
      )}
    >
      <Container>
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-2 py-2 transition-all duration-500",
            scrolled && "glass shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
          )}
        >
          <Link
            href="/"
            data-cursor="link"
            className="focus-ring flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold tracking-tight text-foreground"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-xs font-bold text-white">
              JD
            </span>
            <span className="hidden sm:inline">{SITE.brand}</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor="link"
                className="focus-ring rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <CommandPalette />
            <ThemeToggle className="hidden sm:flex" />
            <Button href={SITE.bookingUrl} size="md" className="hidden sm:inline-flex">
              Book a Call
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[95] flex flex-col bg-background md:hidden"
          >
            <Container className="flex items-center justify-between py-6">
              <span className="text-sm font-semibold tracking-tight">
                {SITE.brand}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-border"
              >
                <X size={18} />
              </button>
            </Container>
            <nav className="flex flex-1 flex-col items-start justify-center gap-2 px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="py-3 text-4xl font-medium tracking-tight text-foreground"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <Container className="flex flex-col gap-4 pb-10">
              <Button
                href={SITE.bookingUrl}
                size="lg"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Book a Call
              </Button>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted">{SITE.location}</span>
                <ThemeToggle />
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
