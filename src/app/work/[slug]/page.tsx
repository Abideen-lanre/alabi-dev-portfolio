import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects, type ProjectStatus } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";
import HeroTitle from "@/components/motion/HeroTitle";
import Reveal from "@/components/motion/Reveal";
import RevealClip from "@/components/motion/RevealClip";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import SlidingUnderlineLink from "@/components/ui/SlidingUnderlineLink";
import { CaseStudyLinks } from "@/components/work/CaseStudyLinks";
import { ProjectCaseStudyDetails } from "@/components/work/ProjectCaseStudyDetails";

const statusBadgeLabels: Partial<Record<ProjectStatus, string>> = {
  "in-progress": "In progress",
  concept: "Concept project",
};

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return buildPageMetadata({
      title: "Project Not Found",
      description: "Case study not found.",
      path: `/work/${slug}`,
    });
  }

  return buildPageMetadata({
    title: project.title,
    description: project.tagline,
    path: `/work/${project.slug}`,
  });
}

// Dynamic case study page generated from src/data/projects.ts.
export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const statusLabel = project.badgeLabel ?? statusBadgeLabels[project.status];
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SlidingUnderlineLink
        href="/#work"
        className="min-h-11 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--amber-text)]"
      >
        <span aria-hidden="true">←</span>
        <span>Back to selected work</span>
      </SlidingUnderlineLink>

      <header className="mt-6 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <HeroTitle
            text={project.title}
            className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]"
          />
          {statusLabel ? <Badge variant="status">{statusLabel}</Badge> : null}
        </div>

        <Reveal delay={0.1}>
          <p className="text-lg leading-relaxed text-[var(--text-muted)] sm:text-xl">
            {project.tagline}
          </p>
        </Reveal>

        <Stagger
          stagger={0.05}
          className="flex flex-wrap items-center gap-3 pt-2"
        >
          <StaggerItem y={10}>
            <CaseStudyLinks
              liveUrl={project.liveUrl}
              repoUrl={project.repoUrl}
              liveLabel={project.liveLabel}
            />
          </StaggerItem>
          {project.stack
            .slice(0, project.caseStudy ? 4 : 3)
            .map((tech) => (
            <StaggerItem key={tech} y={10} lift>
              <Badge>{tech}</Badge>
            </StaggerItem>
          ))}
        </Stagger>
      </header>

      <RevealClip
        delay={0.1}
        className="group mt-10 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)]"
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1600}
          height={900}
          priority
          sizes="(max-width: 1024px) 100vw, 896px"
          className="h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.01]"
        />
      </RevealClip>

      {project.caseStudy ? (
        <ProjectCaseStudyDetails project={project} />
      ) : (
        <div className="mt-12 space-y-10">
        <section aria-labelledby="overview-heading">
          <Stagger stagger={0.12} className="space-y-3">
            <StaggerItem>
              <h2
                id="overview-heading"
                className="text-xl font-semibold text-[var(--text-primary)] sm:text-2xl"
              >
                Overview
              </h2>
            </StaggerItem>
            <StaggerItem>
              <p className="text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                {project.overview}
              </p>
            </StaggerItem>
          </Stagger>
        </section>

        <section aria-labelledby="problem-heading">
          <Stagger stagger={0.12} className="space-y-3">
            <StaggerItem>
              <h2
                id="problem-heading"
                className="text-xl font-semibold text-[var(--text-primary)] sm:text-2xl"
              >
                The Problem
              </h2>
            </StaggerItem>
            <StaggerItem>
              <p className="text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                {project.problem}
              </p>
            </StaggerItem>
          </Stagger>
        </section>

        <section aria-labelledby="solution-heading">
          <Stagger stagger={0.12} className="space-y-3">
            <StaggerItem>
              <h2
                id="solution-heading"
                className="text-xl font-semibold text-[var(--text-primary)] sm:text-2xl"
              >
                What I Built
              </h2>
            </StaggerItem>
            <StaggerItem>
              <p className="text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                {project.solution}
              </p>
            </StaggerItem>
          </Stagger>
        </section>

        <section aria-labelledby="tech-heading" className="space-y-4">
          <Stagger stagger={0.12}>
            <StaggerItem>
              <h2
                id="tech-heading"
                className="text-xl font-semibold text-[var(--text-primary)] sm:text-2xl"
              >
                Tech Used
              </h2>
            </StaggerItem>
          </Stagger>
          <Stagger stagger={0.05} className="flex flex-wrap gap-2.5">
            {project.stack.map((tech) => (
              <StaggerItem key={tech} y={10} lift>
                <Badge>{tech}</Badge>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <section aria-labelledby="outcome-heading">
          <Stagger stagger={0.12} className="space-y-3">
            <StaggerItem>
              <h2
                id="outcome-heading"
                className="text-xl font-semibold text-[var(--text-primary)] sm:text-2xl"
              >
                Outcome
              </h2>
            </StaggerItem>
            <StaggerItem>
              <p className="text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                {project.outcome}
              </p>
            </StaggerItem>
          </Stagger>
        </section>

        <section
          aria-labelledby="links-heading"
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
        >
          <Stagger stagger={0.12}>
            <StaggerItem>
              <h2
                id="links-heading"
                className="text-xl font-semibold text-[var(--text-primary)]"
              >
                Links
              </h2>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-2 text-sm text-[var(--text-muted)] sm:text-base">
                Explore the project or start a conversation about building
                something similar for your team.
              </p>
            </StaggerItem>
          </Stagger>
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CaseStudyLinks
              liveUrl={project.liveUrl}
              repoUrl={project.repoUrl}
              liveLabel={project.liveLabel}
            />
            <ButtonLink href="/contact" variant="ghost" size="md">
              Discuss a project
            </ButtonLink>
          </div>
        </section>
        </div>
      )}

      <nav
        aria-label="Case study navigation"
        className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6"
      >
        <SlidingUnderlineLink
          href="/#work"
          className="min-h-11 text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--amber-text)]"
        >
          <span aria-hidden="true">←</span>
          <span>Back to work</span>
        </SlidingUnderlineLink>
        {nextProject ? (
          <SlidingUnderlineLink
            href={`/work/${nextProject.slug}`}
            className="min-h-11 text-sm font-semibold text-[var(--amber-text)] transition-colors hover:text-[var(--text-primary)]"
          >
            <span>Next project</span>
            <span aria-hidden="true">→</span>
          </SlidingUnderlineLink>
        ) : null}
      </nav>
    </article>
  );
}
