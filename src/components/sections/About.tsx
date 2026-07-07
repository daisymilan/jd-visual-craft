"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { VideoLightbox } from "@/components/ui/VideoLightbox";

const MILESTONES = [
  { year: "2019", label: "Started editing video, chasing the craft" },
  { year: "2021", label: "Expanded into funnels & landing pages" },
  { year: "2023", label: "Became a GoHighLevel & CRM specialist" },
  { year: "Now", label: "Helping businesses scale through systems" },
];

export function About() {
  return (
    <section id="about" className="relative border-t border-border py-24 md:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface to-surface-2">
              <div className="absolute inset-0 grid-backdrop opacity-30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-mono text-[9rem] font-semibold text-foreground/[0.06] sm:text-[11rem]">
                  JD
                </span>
              </div>
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="glass absolute left-6 top-6 flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-foreground"
              >
                <span className="h-2 w-2 rounded-full bg-success" />
                Available for new projects
              </motion.div>
              <div className="glass absolute bottom-6 left-6 right-6 rounded-2xl p-5">
                <p className="text-sm leading-relaxed text-foreground/90">
                  &ldquo;I solve business problems. Not just make things
                  look pretty.&rdquo;
                </p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-muted-2">
                  John Dasoy — Founder, JD Visual Craft
                </p>
              </div>
            </div>
          </motion.div>

          <div>
            <SectionLabel>About</SectionLabel>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
              className="mt-5 text-balance text-3xl font-medium leading-[1.15] tracking-tight text-foreground md:text-4xl"
            >
              I didn&rsquo;t start out building CRMs. I started out chasing
              good footage.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-muted"
            >
              <p>
                In 2019 I picked up editing because I loved the craft — the
                pacing, the color, the feeling a well-cut sequence gives an
                audience. But the more client work I did, the more I noticed
                the same pattern: beautiful content with nowhere to send the
                attention it earned.
              </p>
              <p>
                So I went upstream. I learned the CRMs, the funnels, and the
                automation that turn attention into booked calls and booked
                calls into revenue. Today I build the whole system — not
                just the parts that look good in a portfolio.
              </p>
              <p>
                I still care about the frame, the grade, and the cut. I just
                care more about what happens after someone watches it.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4"
            >
              {MILESTONES.map((m) => (
                <div key={m.year} className="flex flex-col gap-1.5">
                  <span className="font-mono text-sm text-accent">
                    {m.year}
                  </span>
                  <span className="text-xs leading-snug text-muted">
                    {m.label}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="mt-10"
            >
              <VideoLightbox src="/videos/about-reel.mp4" label="Watch my story" />
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
