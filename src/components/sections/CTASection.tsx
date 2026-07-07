"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SITE } from "@/data/nav";

export function CTASection() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-border py-28 md:py-36">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[160px]" />
      <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-30 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />

      <Container className="relative flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Let&rsquo;s work together
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
          className="mt-6 max-w-3xl text-balance text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl"
        >
          Let&rsquo;s build something that{" "}
          <span className="gradient-text-accent">grows your business.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
          className="mt-6 max-w-lg text-balance text-lg text-muted"
        >
          Book a free discovery call. We&rsquo;ll map your bottlenecks and
          figure out exactly what a system built for your business should
          look like.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.24 }}
          className="mt-10 flex flex-col items-center gap-5 sm:flex-row"
        >
          <MagneticButton>
            <Button href={SITE.bookingUrl} size="lg">
              Book a Discovery Call
              <ArrowRight size={16} />
            </Button>
          </MagneticButton>
          <a
            href={`mailto:${SITE.email}`}
            data-cursor="link"
            className="focus-ring flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <Mail size={15} />
            {SITE.email}
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
