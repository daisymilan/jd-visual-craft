"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, PlayCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { HeroVisual } from "@/components/sections/hero/HeroVisual";
import { HERO_STATS } from "@/data/stats";
import { SITE } from "@/data/nav";

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-40 pb-24 md:pt-52 md:pb-32">
      <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/20 blur-[160px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 animate-float rounded-full bg-accent-2/10 blur-[120px]" />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div>
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-muted"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              Booking new projects for {new Date().getFullYear()}
            </motion.div>

            <motion.h1
              {...fadeUp}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
              className="text-balance text-[2.75rem] font-medium leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-[4.2rem]"
            >
              I build systems
              <br />
              that{" "}
              <span className="gradient-text-accent">grow businesses.</span>
            </motion.h1>

            <motion.p
              {...fadeUp}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
              className="mt-7 max-w-lg text-balance text-lg leading-relaxed text-muted"
            >
              Automation, funnels, and content engineered to generate leads
              while you sleep — for agencies, coaches, SaaS teams, and
              high-ticket brands who need more than a freelancer.
            </motion.p>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.28 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <MagneticButton>
                <Button href={SITE.bookingUrl} size="lg">
                  Book a Discovery Call
                  <ArrowRight size={16} />
                </Button>
              </MagneticButton>
              <Button href="#work" variant="secondary" size="lg">
                <PlayCircle size={16} />
                View Portfolio
              </Button>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.38 }}
              className="mt-16 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-border pt-10 sm:grid-cols-4"
            >
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1.5">
                  <div className="font-mono text-2xl font-medium text-foreground sm:text-3xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <span className="text-xs leading-snug text-muted">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="relative hidden lg:block">
            <HeroVisual />
          </div>
        </div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-20 hidden justify-center md:flex"
      >
        <a
          href="#skills"
          aria-label="Scroll to explore"
          className="flex flex-col items-center gap-2 text-muted-2 transition-colors hover:text-foreground"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
            Scroll
          </span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={14} />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
