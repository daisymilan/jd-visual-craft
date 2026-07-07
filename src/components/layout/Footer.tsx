import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { NAV_LINKS, SITE } from "@/data/nav";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-14 py-16 md:py-20">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="max-w-sm">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-xs font-bold text-white">
                JD
              </span>
              {SITE.brand}
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Automation, funnels, and content built to grow businesses —
              not just fill a portfolio.
            </p>
          </div>

          <a
            href={SITE.bookingUrl}
            className="group flex items-center gap-3 text-2xl font-medium tracking-tight text-foreground transition-colors hover:text-accent md:text-3xl"
          >
            {SITE.email}
            <ArrowUpRight
              size={26}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-10 border-t border-border pt-10 sm:grid-cols-4">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-2">
              Navigate
            </span>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-2">
              Connect
            </span>
            {SITE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {social.label}
              </a>
            ))}
          </div>
          <div className="col-span-2 flex flex-col gap-3 sm:col-span-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-2">
              Studio
            </span>
            <p className="text-sm text-muted">{SITE.location}</p>
            <p className="text-sm text-muted">
              Marketing agencies · Coaches · SaaS · Churches · Local business
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-muted-2 sm:flex-row sm:items-center">
          <span>
            © {year} {SITE.name}. All rights reserved.
          </span>
          <span>Designed &amp; built by John Dasoy.</span>
        </div>
      </Container>
    </footer>
  );
}
