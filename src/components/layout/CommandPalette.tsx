"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  Layers,
  Moon,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

type Command = {
  id: string;
  label: string;
  hint: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  action: () => void;
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toggleTheme } = useTheme();

  const commands: Command[] = useMemo(
    () => [
      {
        id: "work",
        label: "View Featured Work",
        hint: "Section",
        icon: Layers,
        action: () => scrollToId("work"),
      },
      {
        id: "services",
        label: "Explore Services",
        hint: "Section",
        icon: Briefcase,
        action: () => scrollToId("services"),
      },
      {
        id: "about",
        label: "About John",
        hint: "Section",
        icon: User,
        action: () => scrollToId("about"),
      },
      {
        id: "process",
        label: "See the Process",
        hint: "Section",
        icon: Sparkles,
        action: () => scrollToId("process"),
      },
      {
        id: "book",
        label: "Book a Discovery Call",
        hint: "Action",
        icon: Calendar,
        action: () => scrollToId("contact"),
      },
      {
        id: "theme",
        label: "Toggle Dark / Light Mode",
        hint: "Action",
        icon: Moon,
        action: () => toggleTheme(),
      },
    ],
    [toggleTheme]
  );

  function scrollToId(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  function openPalette() {
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (prev) return false;
          setQuery("");
          setActiveIndex(0);
          return true;
        });
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      const cmd = filtered[activeIndex];
      if (cmd) {
        cmd.action();
        setOpen(false);
      }
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={openPalette}
        className="focus-ring hidden items-center gap-2 rounded-full border border-border px-3.5 py-2 text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground md:flex"
      >
        <Search size={13} />
        <span>Search</span>
        <kbd className="rounded border border-border-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-muted-2">
          ⌘K
        </kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 backdrop-blur-sm pt-[14vh]"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
                <Search size={16} className="text-muted" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Jump to a section or run a command..."
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-2 focus:outline-none"
                />
                <kbd className="rounded border border-border-strong px-1.5 py-0.5 font-mono text-[10px] text-muted-2">
                  ESC
                </kbd>
              </div>
              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 && (
                  <p className="px-3 py-6 text-center text-sm text-muted">
                    No results found.
                  </p>
                )}
                {filtered.map((cmd, index) => {
                  const Icon = cmd.icon;
                  return (
                    <button
                      key={cmd.id}
                      onClick={() => {
                        cmd.action();
                        setOpen(false);
                      }}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                        index === activeIndex
                          ? "bg-surface-2 text-foreground"
                          : "text-muted"
                      )}
                    >
                      <Icon size={15} />
                      <span className="flex-1">{cmd.label}</span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-2">
                        {cmd.hint}
                      </span>
                      {index === activeIndex && (
                        <ArrowRight size={13} className="text-accent" />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
