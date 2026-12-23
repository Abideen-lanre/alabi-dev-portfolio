// Project case studies and selected work data.

export type ProjectStatus = "live" | "in-progress" | "prototype" | "concept";

export interface CaseStudyHighlight {
  title: string;
  description: string;
}

export interface ArchitectureLayer {
  label: string;
  stack: string;
  detail: string;
  status?: string;
}

export interface ProjectCaseStudy {
  serviceAreas?: string[];
  role: string;
  approach: string;
  builtFeatures: string[];
  inProgress: string[];
  architecture: ArchitectureLayer[];
  architectureNote?: string;
  highlights: CaseStudyHighlight[];
  challenges: CaseStudyHighlight[];
  nextSteps: string[];
}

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
  liveLabel?: string;
  repoUrl?: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  status: ProjectStatus;
  badgeLabel?: string;
  caseStudy?: ProjectCaseStudy;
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
    image: "/images/projects/donation-tracker.png",
    imageAlt: "Preview of the GiveChain NG donation tracking platform",
    featured: true,
    status: "in-progress",
    badgeLabel: "Demo · testnet",
  },
  {
    slug: "jmk-cleaners-website",
    title: "JMK Cleaners",
    tagline:
      "A full-stack booking platform for a Canadian cleaning company serving the Greater Toronto Area.",
    overview:
      "JMK Cleaners (formerly Jumeekay Global Cleaning Services) is a Canada-based cleaning company serving Toronto, Brampton, Mississauga, Oakville, Milton, Markham, Scarborough, Durham Region, and Peel Region. The project pairs a professional online presence with a booking platform rather than a static brochure site.",
    problem:
      "A cleaning company serving multiple Canadian regions needed a professional online presence and a practical booking system, not just a static brochure site.",
    solution:
      "I designed and built the frontend and backend as a solo project: a React frontend, an Express API, and a PostgreSQL database, using a production-style architecture instead of simulated data.",
    stack: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Vite",
      "React Router",
      "JWT",
    ],
    outcome:
      "The frontend is live while the backend is built and tested locally. Frontend-to-backend integration is the current phase, with customer UI and admin tooling still in progress.",
    liveUrl: "https://jmk-cleaners.netlify.app/",
    liveLabel: "View live site",
    repoUrl: "https://github.com/Abideen-lanre/JMK-Cleaners",
    image: "/images/projects/jmk-cleaners.jpg",
    imageAlt: "Website preview of the JMK Cleaners booking platform",
    featured: true,
    status: "in-progress",
    badgeLabel: "In development",
    caseStudy: {
      serviceAreas: [
        "Toronto",
        "Brampton",
        "Mississauga",
        "Oakville",
        "Milton",
        "Markham",
        "Scarborough",
        "Durham Region",
        "Peel Region",
      ],
      role: "I designed and built both the frontend and backend as a solo project, using it as a hands-on way to learn full-stack engineering.",
      approach:
        "I chose a production-style architecture — a React frontend, Express API, and PostgreSQL database — rather than a static brochure site. The backend and database were built and tested locally first; connecting the frontend to the API is the current phase.",
      builtFeatures: [
        "Services API with full CRUD and soft-delete (is_active) so service history is preserved.",
        "Customer registration, login, and current-user endpoint with JWT-protected routes.",
        "Role-based access control with protect and adminOnly middleware; admin roles are assigned separately and never selectable at registration.",
        "Booking API: create a booking, a customer's own bookings, a single booking for its owner or an admin only, all bookings for admins, and status updates for pending, confirmed, in progress, completed, and cancelled.",
        "Automatic customer notifications created whenever an admin changes a booking status, plus endpoints to read and mark notifications.",
        "Security basics: bcryptjs password hashing, duplicate-email checks, email normalisation, password length validation, token expiry, Helmet, and restricted CORS.",
      ],
      inProgress: [
        "Connecting the React booking form, login/registration, and service catalogue to the API (the centralised API utility is already written).",
        "Customer booking history and notifications UI.",
        "Admin dashboard UI.",
        "Online payments (the payments table exists; no gateway is integrated yet).",
        "Production deployment of the backend and database, plus hardening: rate limiting, stronger validation, and better error handling.",
      ],
      architecture: [
        {
          label: "Frontend",
          stack: "React 18 · Vite 5 · React Router 6",
          detail:
            "JavaScript (JSX), external CSS, and Lucide icons. Hosted on Netlify.",
          status: "Live on Netlify",
        },
        {
          label: "API",
          stack: "Node.js · Express.js · JWT",
          detail:
            "Helmet, CORS, dotenv, bcryptjs password hashing, and role-based access middleware.",
          status: "Built & tested locally",
        },
        {
          label: "Database",
          stack: "PostgreSQL",
          detail:
            "Tables for users, services, bookings, payments, and notifications, with foreign keys and indexes.",
          status: "Local",
        },
      ],
      architectureNote:
        "The React frontend is live on Netlify. The Express API and PostgreSQL database are running and tested locally; connecting the frontend to the API is the current phase.",
      highlights: [
        {
          title: "JWT auth with role-based access",
          description:
            "Protected routes and adminOnly middleware separate customer and admin capabilities; admin roles are assigned separately and never selectable at registration.",
        },
        {
          title: "Relational schema design",
          description:
            "Separate tables for users, services, bookings, payments, and notifications, with foreign keys and indexes to keep stored data consistent.",
        },
        {
          title: "Soft deletes for services",
          description:
            "Services use an is_active flag instead of being removed, so service history stays intact for existing records.",
        },
        {
          title: "Automatic status notifications",
          description:
            "When an admin updates a booking status, the API creates a customer notification automatically, with endpoints to read and mark them.",
        },
        {
          title: "Security middleware and checks",
          description:
            "bcryptjs password hashing, duplicate-email checks, email normalisation, password length validation, token expiry, Helmet, and restricted CORS.",
        },
      ],
      challenges: [
        {
          title: "Aligning service slugs with database IDs",
          description:
            "Frontend routes use service slugs while bookings reference service IDs. I had to decide where to resolve that mapping so links stayed readable and stored data stayed relational.",
        },
        {
          title: "Converting booking times for PostgreSQL",
          description:
            "Booking time values needed conversion from the frontend's format into values PostgreSQL could store and return consistently. It showed me why data formats should be defined clearly at the API boundary.",
        },
        {
          title: "Keeping the existing UI while replacing simulated calls",
          description:
            "The interface already worked with simulated submissions. Swapping in real API calls without changing the frontend experience taught me to integrate incrementally and make loading and error states explicit.",
        },
      ],
      nextSteps: [
        "Connect the React booking form, login/registration, and service catalogue to the Express API.",
        "Build the customer booking history and notifications UI.",
        "Build the admin dashboard UI.",
        "Integrate an online payment gateway using the existing payments table.",
        "Deploy the backend and PostgreSQL database to production, then add rate limiting, stronger validation, and improved error handling.",
      ],
    },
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
    image: "/images/projects/blockchain-voting.jpg",
    imageAlt: "Interface preview of the Blockchain Voting System prototype",
    featured: true,
    status: "prototype",
    badgeLabel: "Demo · testnet",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}
