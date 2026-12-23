// Services, process steps, and technical skills data.
// PLACEHOLDER: Refine service bullets, process descriptions, and skill lists to match your offerings.

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  bullets: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  category: "Frontend" | "Backend" | "Web3" | "Tools";
  items: string[];
}

export const services: ServiceItem[] = [
  {
    id: "web-apps",
    title: "Web Apps & Websites",
    summary:
      "Fast, conversion-ready websites and full-stack applications engineered for reliability.",
    // PLACEHOLDER: Refine these three outcome-focused bullets
    bullets: [
      "Mobile-first interfaces that load quickly from social links and turn visitors into inquiries.",
      "Clean backend APIs, databases, and authentication built to stay secure as you scale.",
      "SEO fundamentals, analytics, and maintainable code you can grow without starting over.",
    ],
  },
  {
    id: "web3-dapps",
    title: "Web3 / dApp Development",
    summary:
      "Practical decentralized applications focused on usability, safety, and clear user flows.",
    // PLACEHOLDER: Refine these three outcome-focused bullets
    bullets: [
      "Smart contract architecture and testing designed around real business logic, not hype.",
      "Smooth wallet connection, transaction states, and readable feedback for everyday users.",
      "Full-stack dApp integration linking on-chain actions cleanly with your web dashboard.",
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We clarify your goals, target users, timeline, and the technical scope needed to get results.",
  },
  {
    step: "02",
    title: "Design & Plan",
    description:
      "I map out the architecture, user flows, and milestones so you know exactly what is being built.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Clean, iterative full-stack development with regular updates and live preview links.",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "Deployment, performance checks, and dependable post-launch support as your product grows.",
  },
];

// PLACEHOLDER: Update these skill lists on /about as your stack evolves.
export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5 & CSS3"],
  },
  {
    category: "Backend",
    items: ["Node.js", "REST APIs", "PostgreSQL", "Authentication"],
  },
  {
    category: "Web3",
    items: ["Solidity", "ethers.js", "wagmi", "Smart Contracts", "dApp UX"],
  },
  {
    category: "Tools",
    items: ["Git & GitHub", "Vercel", "Linux & Networking", "Figma"],
  },
];
