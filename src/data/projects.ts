export type Project = {
  slug: string;
  client: string;
  category: "Automation" | "Funnel" | "Video" | "Brand";
  title: string;
  summary: string;
  problem: string;
  solution: string;
  process: string[];
  result: { metric: string; label: string }[];
  tags: string[];
  year: string;
  gradient: [string, string];
};

export const PROJECTS: Project[] = [
  {
    slug: "summit-coaching-crm",
    client: "Summit Coaching Group",
    category: "Automation",
    title: "A CRM that closes deals while the team sleeps",
    summary:
      "Rebuilt a chaotic spreadsheet-based sales process into a self-running GoHighLevel pipeline.",
    problem:
      "Leads were going cold inside inboxes and spreadsheets. Follow-up depended entirely on memory, and the sales team lost roughly a third of every batch of leads before a human ever replied.",
    solution:
      "Designed a full GoHighLevel CRM with intelligent lead routing, automated nurture sequences, and a booking pipeline that qualifies prospects before they ever reach a calendar.",
    process: [
      "Audited the existing sales process and mapped every drop-off point",
      "Architected pipeline stages around actual buyer behavior",
      "Built multi-channel nurture automations across SMS, email, and voicemail drop",
      "Connected calendar, forms, and payments into one closed loop",
    ],
    result: [
      { metric: "48%", label: "Increase in booked calls" },
      { metric: "3.1x", label: "Faster lead response time" },
      { metric: "0", label: "Manual follow-ups required" },
    ],
    tags: ["GoHighLevel", "CRM", "Automation"],
    year: "2025",
    gradient: ["#7c5cff", "#4f8ef7"],
  },
  {
    slug: "north-church-media",
    client: "North Valley Church",
    category: "Video",
    title: "Sunday messages edited to actually get watched",
    summary:
      "A weekly content system turning long-form sermons into a full week of platform-native content.",
    problem:
      "Powerful messages were getting almost no reach online. Raw sermon footage sat unedited, and the team had no repeatable system for turning services into content.",
    solution:
      "Built a weekly editing pipeline — cinematic color grading, kinetic caption design, and platform-specific cuts — turning one Sunday recording into a week of content built to be watched, not skipped.",
    process: [
      "Defined a visual identity: grade, type system, pacing",
      "Built a repeatable weekly edit template and delivery workflow",
      "Cut long-form messages into short, hook-driven segments",
      "Delivered platform-native exports for every channel",
    ],
    result: [
      { metric: "6.4x", label: "Growth in weekly reach" },
      { metric: "22 min", label: "Average watch time gained" },
      { metric: "5", label: "Pieces of content per service" },
    ],
    tags: ["Video Editing", "Motion Graphics", "Color"],
    year: "2024",
    gradient: ["#ff7a59", "#7c5cff"],
  },
  {
    slug: "vantage-saas-funnel",
    client: "Vantage Analytics",
    category: "Funnel",
    title: "A demo funnel engineered to sell itself",
    summary:
      "A conversion-first landing system that replaced a generic marketing site for a B2B SaaS launch.",
    problem:
      "The existing site explained features but never made a case. Demo requests were low and the page failed to distinguish qualified buyers from browsers.",
    solution:
      "Built a single-purpose funnel — positioning, proof, and a friction-light demo request — backed by an automated qualification and scheduling sequence.",
    process: [
      "Rewrote positioning around outcomes instead of features",
      "Designed a high-contrast, single-CTA landing experience",
      "Built automated lead scoring and instant calendar routing",
      "A/B tested headline and CTA structure over four weeks",
    ],
    result: [
      { metric: "2.8x", label: "Demo request conversion rate" },
      { metric: "61%", label: "Lower cost per qualified lead" },
      { metric: "14 days", label: "From build to live launch" },
    ],
    tags: ["Landing Page", "Funnel", "CRO"],
    year: "2025",
    gradient: ["#4f8ef7", "#34d399"],
  },
  {
    slug: "loom-agency-rebrand",
    client: "Loom Creative Agency",
    category: "Brand",
    title: "Full-funnel content system for a growing agency",
    summary:
      "End-to-end automation and content engine supporting a nine-person agency's client acquisition.",
    problem:
      "Client onboarding, proposals, and content production all lived in different tools. Nothing talked to each other, and growth was capped by manual coordination.",
    solution:
      "Unified the agency's operations inside one automated system — CRM, onboarding, and a monthly content production pipeline for their own marketing.",
    process: [
      "Mapped the full client lifecycle from lead to offboarding",
      "Automated proposal generation and contract delivery",
      "Built an internal dashboard for pipeline visibility",
      "Produced a recurring brand video series for their own funnel",
    ],
    result: [
      { metric: "40%", label: "Reduction in admin hours" },
      { metric: "2x", label: "Client capacity without new hires" },
      { metric: "9", label: "Systems unified into one" },
    ],
    tags: ["CRM", "Workflow Automation", "Video"],
    year: "2024",
    gradient: ["#7c5cff", "#ff7a59"],
  },
] as const;

export const PROJECT_FILTERS = [
  "All",
  "Automation",
  "Funnel",
  "Video",
  "Brand",
] as const;
