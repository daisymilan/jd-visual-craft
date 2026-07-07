"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/data/testimonials";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}

export function Testimonials() {
  return (
    <section className="relative border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Client Results"
          title="Don't just take the pitch — take the results."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: (index % 2) * 0.1 }}
              className="group flex flex-col justify-between gap-8 rounded-2xl border border-border bg-surface p-8 transition-colors duration-300 hover:border-border-strong"
            >
              <div>
                <Quote size={22} className="text-accent/60" />
                <p className="mt-5 text-balance text-lg leading-relaxed text-foreground/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 font-mono text-xs font-semibold text-white">
                    {initials(t.name)}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-border-strong bg-surface-2 px-3 py-1.5 font-mono text-[11px] text-success">
                  {t.result}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
