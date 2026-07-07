"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/data/nav";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[95] flex items-end justify-center bg-black/70 backdrop-blur-md sm:items-center sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-border-strong bg-surface shadow-2xl sm:rounded-3xl"
          >
            <div
              className="relative h-48 shrink-0 sm:h-56"
              style={{
                background: `linear-gradient(135deg, ${project.gradient[0]}, ${project.gradient[1]})`,
              }}
            >
              <div className="absolute inset-0 opacity-20 grid-backdrop" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-black/10" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="focus-ring absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
              >
                <X size={16} />
              </button>
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between">
                <span className="rounded-full bg-black/30 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-sm">
                  {project.category} · {project.year}
                </span>
              </div>
            </div>

            <div className="overflow-y-auto px-7 py-8 sm:px-10 sm:py-10">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                {project.client}
              </span>
              <h3 className="mt-3 text-balance text-2xl font-medium leading-tight tracking-tight text-foreground sm:text-3xl">
                {project.title}
              </h3>

              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Problem
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  Process
                </h4>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {project.process.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                    >
                      <Check size={15} className="mt-0.5 shrink-0 text-success" />
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl border border-border bg-surface-2/60 p-6">
                {project.result.map((r) => (
                  <div key={r.label} className="flex flex-col gap-1">
                    <span className="font-mono text-xl font-medium text-foreground sm:text-2xl">
                      {r.metric}
                    </span>
                    <span className="text-[11px] leading-snug text-muted">
                      {r.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted">
                  Want results like this for your business?
                </p>
                <Button href={SITE.bookingUrl} size="md">
                  Book a Discovery Call
                  <ArrowRight size={15} />
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
