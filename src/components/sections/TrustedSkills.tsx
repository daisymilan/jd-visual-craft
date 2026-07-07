"use client";

import { motion } from "framer-motion";
import {
  Boxes,
  Clapperboard,
  Cpu,
  Filter,
  Gauge,
  LayoutTemplate,
  Palette,
  Plug,
  Workflow,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SKILLS } from "@/data/skills";

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  GoHighLevel: Boxes,
  "CRM Architecture": Gauge,
  "Sales Funnels": Filter,
  "Workflow Automation": Workflow,
  "API Integrations": Plug,
  "Landing Pages": LayoutTemplate,
  "Video Editing": Clapperboard,
  "Motion Graphics": Cpu,
  "Color Grading": Palette,
};

export function TrustedSkills() {
  return (
    <section id="skills" className="relative border-t border-border py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Capabilities"
          title="One operator. Every system your business needs."
          description="From CRM architecture to cinematic color grading — the systems and content that usually take an agency and three vendors."
        />

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill, index) => {
            const Icon = ICONS[skill.name] ?? Boxes;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                  delay: (index % 3) * 0.08,
                }}
                className="group relative flex flex-col gap-5 bg-background p-7 transition-colors duration-300 hover:bg-surface md:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-2 text-accent transition-transform duration-300 group-hover:scale-110">
                    <Icon size={18} />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-2">
                    {skill.category}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-medium tracking-tight text-foreground">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {skill.description}
                  </p>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-none opacity-0 ring-1 ring-inset ring-accent/30 transition-opacity duration-300 group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
