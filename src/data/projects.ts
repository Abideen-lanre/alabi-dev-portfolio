// Project case studies data.
// PLACEHOLDER: Replace all project copy, metrics, links, and screenshot images in /public/images/projects/ with your real work.

export type ProjectStatus = "live" | "in-progress" | "prototype" | "concept";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  stack: string[];
  outcome: string;
  liveUrl?: string;
  repoUrl?: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  status: ProjectStatus;
  badgeLabel?: string;
}

export const projects: Project[] = [
  {
    slug: "plum-and-rye-bakehouse",
    title: "Plum & Rye Bakehouse",
    tagline:
      "A cafe and bakery site with a live open/closed status, an order builder that sends a ready-made message to WhatsApp, a custom cake request form, and a dark mode that spreads out from the toggle.",
    overview:
      "A concept storefront for an artisan cafe and bakery designed to turn local social visitors into direct WhatsApp orders and custom cake inquiries without checkout friction.",
    problem:
      "Small bakeries often lose mobile customers to slow PDF menus or confusing back-and-forth DMs when customers just want to know if the shop is open, pick items, and send an order.",
    solution:
      "Built in Next.js with Framer Motion and custom CSS: displays live open/closed hours, lets visitors build a basket that formats into a pre-filled WhatsApp message, includes a custom cake request form, and features a circular dark-mode reveal expanding from the toggle button.",
    stack: ["Next.js", "Framer Motion", "CSS"],
    outcome:
      "Concept project demonstrating smooth editorial motion, zero-backend WhatsApp ordering, and mobile-first local business conversion.",
    liveUrl: "https://plum-and-rye-demo.netlify.app",
    repoUrl: "https://github.com/Abideen-lanre/Plum-and-Rye",
    image: "/images/projects/plum-and-rye.png",
    imageAlt: "Website preview of the Plum & Rye Bakehouse concept project",
    featured: true,
    status: "concept",
  },
  {
    slug: "blockchain-voting-system",
    title: "Blockchain Voting System",
    tagline:
      "A smart-contract voting system where every vote is recorded on-chain, so anyone can verify the results.",
    overview:
      "A working prototype of a decentralized voting application: a Solidity smart contract that enforces the voting rules, tested with Hardhat, and a web interface connected to it through ethers.js.",
    problem:
      "In many elections, voters have to trust a count they cannot check, and a single central database can be changed without anyone noticing. This project explores how blockchain can make results transparent and tamper-resistant.",
    solution:
      "Wrote a Solidity smart contract to handle the voting logic and record votes on-chain, backed by automated Hardhat tests. Connected it to a web frontend with ethers.js so votes and results are read directly from the contract.",
    stack: ["Solidity", "Hardhat", "ethers.js", "HTML/CSS/JS"],
    outcome:
      "A tested, working prototype that shows how on-chain voting makes results publicly verifiable.",
    // TODO: add repoUrl once the repo is public, e.g. "https://github.com/Abideen-lanre/<repo-name>"
    image: "/images/projects/blockchain-voting.jpg",
    imageAlt: "Interface preview of the Blockchain Voting System prototype",
    featured: true,
    status: "prototype",
    badgeLabel: "Demo · testnet",
  },
  {
    slug: "givechain-ng",
    title: "GiveChain NG",
    tagline:
      "A donation platform where donors can see exactly where their money goes, with every transaction public and traceable.",
    overview:
      "GiveChain NG is a blockchain-based donation platform designed for Nigeria, where doubt about how donations are used holds many people back from giving. Donations are recorded on a public ledger so anyone can follow the money.",
    problem:
      "Donors often cannot see what happens to their money after they send it, and organizers lose support when they cannot prove how funds were used.",
    solution:
      "Designed a platform where each donation is a public, traceable transaction, so donors can follow their money from giving to spending. The project is organized into smart contracts, a web app, a server, and full documentation.",
    stack: ["Blockchain", "Smart contracts", "Web app", "API server"],
    outcome:
      "In development: the project structure and documentation are in place and the build is in progress.",
    // TODO: add repoUrl once the repo is public
    image: "/images/projects/donation-tracker.png",
    imageAlt: "Preview of the GiveChain NG donation tracking platform",
    featured: true,
    status: "in-progress",
    badgeLabel: "Demo · testnet",
  },
  {
    slug: "jmk-cleaners-website",
    title: "JMK Cleaners Website",
    tagline:
      "A full-stack booking website for a cleaning company serving the Greater Toronto Area.",
    overview:
      "A service website and booking system for JMK Cleaners, a Canada-based cleaning company serving Toronto, Brampton, Mississauga, Oakville, Markham, Milton and surrounding regions.",
    problem:
      "A local service business needs more than a brochure site: customers want to see the services clearly and request a booking from their phones, and the owner needs a reliable way to manage those requests.",
    solution:
      "Built the front-end in React with React Router, then added an Express back-end connected to a PostgreSQL database. Next up: services and bookings data, user accounts, an admin dashboard, payments and notifications.",
    stack: ["React", "Vite", "Node.js", "Express", "PostgreSQL"],
    outcome:
      "In development: the React front-end is complete, and the Express back-end is running and connected to PostgreSQL. Bookings, accounts and the admin dashboard are next.",
    image: "/images/projects/jumeekay-cleaning.png",
    imageAlt: "Website preview of the JMK Cleaners project",
    featured: true,
    status: "in-progress",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}