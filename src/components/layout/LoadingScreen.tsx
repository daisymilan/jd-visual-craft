"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

export function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [display, setDisplay] = useState(0);
  const progress = useMotionValue(0);
  const spring = useSpring(progress, { stiffness: 80, damping: 20 });
  const scaleX = useTransform(spring, [0, 100], [0, 1]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    progress.set(100);
    const unsub = spring.on("change", (v) => setDisplay(Math.round(v)));
    const timeout = setTimeout(() => {
      setDone(true);
      document.body.style.overflow = "";
    }, 1400);
    return () => {
      clearTimeout(timeout);
      unsub();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-background"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-sm uppercase tracking-[0.3em] text-muted"
          >
            JD Visual Craft
          </motion.div>
          <div className="flex items-baseline gap-1 font-mono text-6xl font-medium text-foreground tabular-nums">
            {display}
            <span className="text-lg text-muted">%</span>
          </div>
          <div className="h-px w-40 overflow-hidden bg-border">
            <motion.div
              style={{ scaleX }}
              className="h-full w-full origin-left bg-gradient-to-r from-accent to-accent-2"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
