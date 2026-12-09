// Edit this file to update the whole site.
export const profile = {
  name: "Rashmi",
  role: "Frontend engineer",
  location: "San Francisco Bay Area, CA",
  intro:
    "I build fast, accessible interfaces with React, Next.js and TypeScript, and I like owning a feature from component design to production.",
  about: [
    "I'm a frontend developer with about four years of experience turning product ideas into polished web apps. I started as a junior developer and grew into a senior role.",
    "I care about clean TypeScript, thoughtful UX and code that teammates enjoy working in.",
  ],
  links: {
    email: "mailto:you@example.com",
    github: "https://github.com/your-username",
    linkedin: "https://www.linkedin.com/in/your-username",
  },
};

export type Skill = { name: string; blurb: string; uses: string[] };

export const skills: Skill[] = [
  { name: "React", blurb: "Component-driven UIs with hooks and composition.", uses: ["Reusable component libraries", "Performance tuning", "Accessible patterns"] },
  { name: "Next.js", blurb: "Full-stack React with routing, SSR and static generation.", uses: ["App Router", "Server and client components", "SEO and metadata"] },
  { name: "TypeScript", blurb: "Type-safe code that scales with the team.", uses: ["Typed props and APIs", "Generics and utility types", "Safer refactors"] },
  { name: "Redux", blurb: "Predictable state for complex application flows.", uses: ["Store design", "Async data flows", "Selectors and memoization"] },
  { name: "JavaScript", blurb: "Modern ES features and browser APIs.", uses: ["Async patterns", "DOM and events", "Tooling"] },
];

export const jobs = [
  {
    company: "Adcuratio Media Inc",
    place: "Bangalore, India",
    title: "Frontend Developer, junior to senior",
    period: "About 4 years",
    details: ["Grew from junior developer to senior developer.", "Worked on React, Next.js and TypeScript web applications."],
  },
];
