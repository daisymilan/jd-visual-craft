"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Zap } from "lucide-react";

const PIPELINE = [
  {
    stage: "New Lead",
    cards: ["Marcus R.", "Priya A."],
  },
  {
    stage: "Nurturing",
    cards: ["Vantage Co.", "Daniel C."],
  },
  {
    stage: "Booked",
    cards: ["Loom Agency"],
  },
];

const BARS = [38, 58, 46, 72, 64, 88, 96];

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 150, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 150, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 10);
    rotateX.set(py * -10);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <div className="relative" style={{ perspective: 1400 }}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        className="glass relative w-full rounded-3xl p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] sm:p-5"
      >
        <div className="flex items-center justify-between border-b border-border pb-3.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff6159]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
            </span>
            Pipeline · Live
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-4">
          {PIPELINE.map((col, colIndex) => (
            <div key={col.stage} className="flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-2">
                {col.stage}
              </span>
              {col.cards.map((card, i) => (
                <motion.div
                  key={card}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.6 + colIndex * 0.15 + i * 0.1,
                    duration: 0.5,
                  }}
                  className="rounded-lg border border-border bg-surface-2 px-2.5 py-2 text-[11px] text-foreground/90"
                >
                  {card}
                </motion.div>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-5 flex h-24 items-end justify-between gap-1.5 rounded-xl border border-border bg-surface-2/60 p-4">
          {BARS.map((h, i) => (
            <motion.span
              key={i}
              initial={{ height: 4 }}
              animate={{ height: `${h}%` }}
              transition={{
                delay: 0.9 + i * 0.06,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="w-full rounded-full bg-gradient-to-t from-accent to-accent-2"
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20, y: 20 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass absolute -right-4 -top-4 flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-foreground shadow-lg sm:-right-6 sm:-top-6"
          style={{ transform: "translateZ(60px)" }}
        >
          <Zap size={13} className="text-accent" />
          Automation Active
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20, y: -10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass absolute -bottom-6 -left-4 flex items-center gap-2.5 rounded-2xl px-4 py-3 text-xs shadow-lg sm:-left-8"
          style={{ transform: "translateZ(60px)" }}
        >
          <CheckCircle2 size={16} className="text-success" />
          <div className="flex flex-col">
            <span className="font-medium text-foreground">Deal closed</span>
            <span className="text-muted-2">Automated follow-up</span>
          </div>
          <ArrowUpRight size={13} className="ml-1 text-muted-2" />
        </motion.div>
      </motion.div>
    </div>
  );
}
