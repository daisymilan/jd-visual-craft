export type Service = {
  title: string;
  description: string;
  deliverables: string[];
  index: string;
};

export const SERVICES: Service[] = [
  {
    index: "01",
    title: "GoHighLevel Setup",
    description:
      "A fully configured GoHighLevel account built around your sales process, not a generic template.",
    deliverables: [
      "Full account architecture & white-label setup",
      "Pipeline and stage design",
      "Custom fields, tagging, and reporting",
    ],
  },
  {
    index: "02",
    title: "CRM Systems",
    description:
      "A single source of truth for every lead, client, and deal — built to scale without extra headcount.",
    deliverables: [
      "Lead routing & lifecycle logic",
      "Sales pipeline configuration",
      "Team permissions & handoff rules",
    ],
  },
  {
    index: "03",
    title: "Workflow Automation",
    description:
      "The repetitive work your team does by hand, replaced by automations that run in the background.",
    deliverables: [
      "Multi-step nurture sequences",
      "Internal ops & notification automation",
      "Trigger-based task assignment",
    ],
  },
  {
    index: "04",
    title: "Landing Pages",
    description:
      "Fast, distraction-free pages designed around a single conversion goal.",
    deliverables: [
      "Conversion-focused UX design",
      "Mobile-first responsive build",
      "Analytics & pixel integration",
    ],
  },
  {
    index: "05",
    title: "Sales Funnels",
    description:
      "A complete path from stranger to booked call, engineered stage by stage.",
    deliverables: [
      "Offer & funnel architecture",
      "Automated follow-up sequencing",
      "Booking & payment integration",
    ],
  },
  {
    index: "06",
    title: "Video Editing",
    description:
      "Story-driven edits built to hold attention and move viewers toward action.",
    deliverables: [
      "Long-form & short-form editing",
      "Sound design & pacing",
      "Platform-native exports",
    ],
  },
  {
    index: "07",
    title: "Motion Graphics",
    description:
      "Kinetic type, brand animation, and visual polish that separates premium content from average content.",
    deliverables: [
      "Custom kinetic typography",
      "Logo & brand animation",
      "Animated lower thirds & titles",
    ],
  },
  {
    index: "08",
    title: "Consulting",
    description:
      "A second set of experienced eyes on your systems, content, and growth bottlenecks.",
    deliverables: [
      "Systems & funnel audit",
      "Growth roadmap & prioritization",
      "Ongoing strategic support",
    ],
  },
] as const;
