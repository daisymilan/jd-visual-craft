"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/data/process";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="relative border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="How We Work"
          title="A clear, repeatable process — from first call to compounding results."
          align="center"
          className="mx-auto"
        />

        <div ref={ref} className="relative mt-20">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-border md:block" />
          <motion.div
            style={{ scaleX }}
            className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-gradient-to-r from-accent to-accent-2 md:block"
          />

          <div className="grid grid-cols-1 gap-10 md:grid-cols-5 md:gap-6">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
                className="relative flex flex-col gap-4 md:pt-0"
              >
                <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-5">
                  <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border-strong bg-background font-mono text-sm text-foreground">
                    {step.index}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-medium tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
