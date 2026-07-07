export type Skill = {
  name: string;
  category: "Systems" | "Content";
  description: string;
};

export const SKILLS: Skill[] = [
  {
    name: "GoHighLevel",
    category: "Systems",
    description: "Full account builds, pipelines, and white-label setup.",
  },
  {
    name: "CRM Architecture",
    category: "Systems",
    description: "Lead routing, tagging logic, and lifecycle automation.",
  },
  {
    name: "Sales Funnels",
    category: "Systems",
    description: "High-converting funnels engineered around one goal.",
  },
  {
    name: "Workflow Automation",
    category: "Systems",
    description: "Multi-step automations that replace manual busywork.",
  },
  {
    name: "API Integrations",
    category: "Systems",
    description: "Connecting tools so data moves without a human touch.",
  },
  {
    name: "Landing Pages",
    category: "Systems",
    description: "Fast, conversion-first pages built to a single CTA.",
  },
  {
    name: "Video Editing",
    category: "Content",
    description: "Narrative-driven edits engineered to hold attention.",
  },
  {
    name: "Motion Graphics",
    category: "Content",
    description: "Kinetic type and brand animation that feels premium.",
  },
  {
    name: "Color Grading",
    category: "Content",
    description: "Cinematic color science tuned to brand and mood.",
  },
] as const;
