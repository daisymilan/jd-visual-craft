export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
  result: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Marcus Reign",
    role: "Founder",
    company: "Summit Coaching Group",
    quote:
      "John didn't just build us a CRM — he rebuilt how our entire sales team operates. Leads stopped falling through the cracks in the first week.",
    result: "48% more booked calls",
  },
  {
    name: "Pastor Elena Voss",
    role: "Media Director",
    company: "North Valley Church",
    quote:
      "We finally have a system instead of chaos. Every service turns into a week of content without anyone scrambling on Monday morning.",
    result: "6.4x weekly reach",
  },
  {
    name: "Priya Anand",
    role: "Head of Growth",
    company: "Vantage Analytics",
    quote:
      "He thinks like a strategist first, editor second. The funnel he built outperformed an agency quote we'd gotten for triple the price.",
    result: "2.8x demo conversion",
  },
  {
    name: "Daniel Cho",
    role: "Managing Partner",
    company: "Loom Creative Agency",
    quote:
      "Clear communication, on-time delivery, and systems that actually hold up under real client volume. Exactly what we needed.",
    result: "40% less admin time",
  },
] as const;
