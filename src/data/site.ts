// Central site configuration.

// Set SITE_URL once deployed to Vercel / a custom domain (leave empty until live).
export const SITE_URL = "";
export const PORTFOLIO_URL = SITE_URL || "/";
export const INSTAGRAM_URL = ""; // Add your Instagram profile URL when available; empty hides the link.

export const LOCATION_LINE = "Abuja, Nigeria · Open to remote opportunities";

export interface WhatsAppContact {
  label: string;
  number: string;
  primary?: boolean;
}

export const site = {
  name: "Abideen Alabi",
  title: "Abideen Alabi — Full-Stack & Web3 Developer | Alabi.Dev",
  brand: "Alabi.Dev",
  url: SITE_URL,
  location: LOCATION_LINE,
  tagline:
    "Fast, modern web apps and practical web3 products for businesses and startups.",
  description: `Founder of Alabi.Dev. Full-stack development with a focus on secure, well-built web apps and web3 products. ${LOCATION_LINE}.`,
  email: "abideenalabi1210@gmail.com",
  whatsapp: [
    { label: "Nigeria", number: "+234 815 230 5398", primary: true },
    { label: "Canada", number: "+1 416 555 0199" },
  ] as readonly WhatsAppContact[],
  whatsappDefaultMessage:
    "Hi Abideen, I found you through Alabi.Dev and I'd like to discuss a project.",
  twitter: "https://x.com/abideen_alabi_?s=11",
  tiktok: "https://www.tiktok.com/@alabi.dev",
  github: "https://github.com/Abideen-lanre",
  linkedin:
    "https://www.linkedin.com/in/abideen-alabi-7145ab301?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  resumePath: "/resume/Abideen-Alabi-Resume.pdf",
  resumeFileName: "Abideen-Alabi-Resume.pdf",
  ogImage: "/images/portrait-hero.webp",
  ogImageWidth: 1122,
  ogImageHeight: 1402,
  navLinks: [
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export function getPrimaryWhatsApp(): WhatsAppContact {
  return site.whatsapp.find((entry) => entry.primary) ?? site.whatsapp[0];
}

export function getSecondaryWhatsApp(): WhatsAppContact | undefined {
  return site.whatsapp.find((entry) => !entry.primary);
}

export function getWhatsAppUrl(
  number: string = getPrimaryWhatsApp().number,
  message: string = site.whatsappDefaultMessage
): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getMailtoUrl(
  subject: string = "Project Inquiry — Alabi.Dev"
): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
