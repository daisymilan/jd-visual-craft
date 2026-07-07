"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECTS, PROJECT_FILTERS, type Project } from "@/data/projects";
import { ProjectCard } from "@/components/sections/work/ProjectCard";
import { ProjectModal } from "@/components/sections/work/ProjectModal";
import { cn } from "@/lib/utils";

export function FeaturedWork() {
  const [filter, setFilter] = useState<(typeof PROJECT_FILTERS)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <section id="work" className="relative border-t border-border py-24 md:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Work"
            title="Systems and content built for measurable results."
            description="Every project below solved a real business problem — not just a design brief."
            className="max-w-xl"
          />

          <div className="flex flex-wrap gap-2">
            {PROJECT_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cn(
                  "focus-ring rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-300",
                  filter === f
                    ? "border-accent bg-accent-soft text-foreground"
                    : "border-border text-muted hover:border-border-strong hover:text-foreground"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                onOpen={setSelected}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
