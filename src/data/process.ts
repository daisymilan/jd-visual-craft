export type ProcessStep = {
  index: string;
  title: string;
  description: string;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    title: "Discovery",
    description:
      "We map your business, your bottlenecks, and what growth actually depends on before a single tool gets touched.",
  },
  {
    index: "02",
    title: "Strategy",
    description:
      "A clear plan — systems, funnel, and content — built around your specific goals and numbers, not guesswork.",
  },
  {
    index: "03",
    title: "Build",
    description:
      "Your CRM, automations, funnel, or content get built with the precision of a system meant to run without you.",
  },
  {
    index: "04",
    title: "Launch",
    description:
      "Everything goes live with testing, QA, and a clean handoff — no loose ends, no guesswork on launch day.",
  },
  {
    index: "05",
    title: "Optimize",
    description:
      "Real data replaces assumptions. We refine what's working and fix what isn't until performance compounds.",
  },
] as const;

export const WHY_HIRE_ME = [
  {
    title: "I understand marketing — not just editing.",
    description:
      "Every cut, automation, and page is built to move a business metric, not just look impressive in a reel.",
  },
  {
    title: "I automate businesses instead of adding more work.",
    description:
      "Systems are designed to remove manual effort from your team's day, not create another tool to manage.",
  },
  {
    title: "I think like a business owner.",
    description:
      "Decisions get weighed against revenue, retention, and time — the same way you weigh them.",
  },
  {
    title: "I communicate clearly.",
    description:
      "No jargon, no disappearing for weeks. You always know exactly where a project stands.",
  },
  {
    title: "I deliver on time.",
    description:
      "Timelines are set with real production capacity in mind, then honored — every time.",
  },
] as const;
