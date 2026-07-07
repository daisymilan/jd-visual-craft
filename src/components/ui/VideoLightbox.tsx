"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PlayCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function VideoLightbox({
  src,
  label = "Watch showreel",
  className,
}: {
  src: string;
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <>
      <button
        type="button"
        data-cursor="link"
        onClick={() => setOpen(true)}
        className={cn(
          "focus-ring group inline-flex items-center gap-2.5 text-sm font-medium text-foreground",
          className
        )}
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong transition-colors group-hover:border-accent group-hover:text-accent">
          <PlayCircle size={18} />
        </span>
        {label}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-6 backdrop-blur-md"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close video"
                className="focus-ring absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/70"
              >
                <X size={16} />
              </button>
              <div className="aspect-video w-full bg-black">
                {!errored ? (
                  <video
                    src={src}
                    controls
                    autoPlay
                    onError={() => setErrored(true)}
                    className="h-full w-full"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-center">
                    <PlayCircle size={28} className="text-muted" />
                    <p className="max-w-xs text-sm text-muted">
                      Showreel coming soon — drop a video file at{" "}
                      <code className="text-foreground">{src}</code>.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
