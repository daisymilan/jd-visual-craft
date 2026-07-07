"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/data/services";
import { SITE } from "@/data/nav";

export function Services() {
  return (
    <section id="services" className="relative border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Everything a growing business needs — under one roof."
          description="Pick a single system or a full build. Every service is designed to plug directly into revenue."
        />

        <div className="mt-16 flex flex-col divide-y divide-border border-t border-border">
          {SERVICES.map((service, index) => (
            <motion.a
              key={service.title}
              href={SITE.bookingUrl}
              data-cursor="link"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: (index % 4) * 0.05 }}
              className="group grid grid-cols-1 items-start gap-4 py-8 transition-colors duration-300 hover:bg-surface sm:grid-cols-[80px_1fr_1fr_auto] sm:items-center sm:gap-8 sm:px-4"
            >
              <span className="font-mono text-sm text-muted-2">
                {service.index}
              </span>
              <h3 className="text-xl font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
                {service.title}
              </h3>
              <div className="flex flex-col gap-2">
                <p className="text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <ul className="flex flex-wrap gap-x-4 gap-y-1">
                  {service.deliverables.map((d) => (
                    <li
                      key={d}
                      className="text-xs text-muted-2 before:mr-1.5 before:content-['·']"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <ArrowRight
                size={18}
                className="hidden shrink-0 text-muted-2 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent sm:block"
              />
            </motion.a>
          ))}
        </div>
      </Container>
    </section>
  );
}
