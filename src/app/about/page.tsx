import type { Metadata } from "next";
import Image from "next/image";
import { skillGroups } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import Magnetic from "@/components/motion/Magnetic";
import Reveal from "@/components/motion/Reveal";
import RevealClip from "@/components/motion/RevealClip";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { AmberDot } from "@/components/ui/AmberDot";
import { Badge } from "@/components/ui/Badge";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "About Abideen Alabi",
  description:
    "About Abideen Alabi, Founder of Alabi.Dev — full-stack and web3 developer focused on reliable backends, networking, and practical dApps.",
  path: "/about",
});

// About page featuring Abideen Alabi's story, primary resume download CTA, and grouped technical skills.
export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
            Abideen Alabi
          </h1>
          <p className="mt-2 inline-flex items-center gap-2 text-base font-medium text-[var(--amber-text)] sm:text-lg">
            <AmberDot />
            <span>Founder, Alabi.Dev</span>
          </p>

          <Stagger
            stagger={0.12}
            className="mt-8 space-y-5 text-base leading-relaxed text-[var(--text-muted)] sm:text-[1.0625rem]"
          >
            <StaggerItem>
              <p>
                My path into tech started at junior school graduation, when I
                was named best in computer studies. It stuck. I took my first
                web development courses, kept digging, and found my way into
                software engineering.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p>
                Today I build web apps and web3 products for businesses and
                startups. I care most about the part people never see: the
                backend, the infrastructure, and the security behind it. I like
                being the system behind the system.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p>
                That&apos;s also why I&apos;m finishing a six-month, hands-on
                networking course this month. I want to understand how what I
                build actually runs, connects, and stays safe.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p>
                Right now I&apos;m bringing web3 into my work, building dApps
                that are practical, not just buzzwords. If you have an idea or a
                business that needs a product built properly, let&apos;s talk.
              </p>
            </StaggerItem>
          </Stagger>

          <div className="mt-8">
            <Magnetic>
              <ResumeButton variant="primary" />
            </Magnetic>
          </div>
        </div>

        <div className="lg:col-span-5">
          <RevealClip
            x={-16}
            className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 lg:max-w-none"
          >
            <Image
              src="/images/portrait-about-square.webp"
              alt="Abideen Alabi, Founder of Alabi.Dev"
              width={900}
              height={900}
              priority
              className="aspect-square w-full rounded-xl object-cover"
            />
          </RevealClip>
        </div>
      </div>

      <section
        aria-labelledby="skills-heading"
        className="mt-16 border-t border-[var(--border-subtle)] pt-14"
      >
        <SectionHeading
          id="skills-heading"
          title="Skills & Tools"
          description="Core technologies used across client web applications, infrastructure, and web3 builds."
        />

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.08} className="h-full">
              <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-200 hover:border-[var(--amber)]/40">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
                  <AmberDot />
                  <span>{group.category}</span>
                </h3>
                <Stagger
                  stagger={0.05}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {group.items.map((skill) => (
                    <StaggerItem key={skill} lift y={10}>
                      <Badge>{skill}</Badge>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
