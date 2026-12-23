import { Fragment } from "react";
import type { Project } from "@/data/projects";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { AmberDot } from "@/components/ui/AmberDot";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CaseStudyLinks } from "@/components/work/CaseStudyLinks";

const sectionTitleClass =
  "text-xl font-semibold text-[var(--text-primary)] sm:text-2xl";
const eyebrowClass =
  "flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--amber-text)]";

interface ProjectCaseStudyDetailsProps {
  project: Project;
}

// Extended case study sections for projects with structured, in-depth details.
export function ProjectCaseStudyDetails({
  project,
}: ProjectCaseStudyDetailsProps) {
  const caseStudy = project.caseStudy;

  if (!caseStudy) return null;

  return (
    <div className="mt-12 space-y-12">
      {/* Overview */}
      <section aria-labelledby="overview-heading">
        <Stagger stagger={0.12} className="space-y-4">
          <StaggerItem>
            <h2 id="overview-heading" className={sectionTitleClass}>
              Overview
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {project.overview}
            </p>
          </StaggerItem>
          {caseStudy.serviceAreas?.length ? (
            <StaggerItem>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
                <p className={eyebrowClass}>
                  <AmberDot />
                  <span>Service areas</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {caseStudy.serviceAreas.map((area) => (
                    <Badge key={area}>{area}</Badge>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ) : null}
        </Stagger>
      </section>

      {/* Role and approach */}
      <section aria-labelledby="role-heading">
        <Stagger stagger={0.12} className="space-y-4">
          <StaggerItem>
            <h2 id="role-heading" className={sectionTitleClass}>
              My Role &amp; Approach
            </h2>
          </StaggerItem>
          <StaggerItem>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
                <p className={eyebrowClass}>
                  <AmberDot />
                  <span>My role</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {caseStudy.role}
                </p>
              </div>
              <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
                <p className={eyebrowClass}>
                  <AmberDot />
                  <span>Approach</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {caseStudy.approach}
                </p>
              </div>
            </div>
          </StaggerItem>
        </Stagger>
      </section>

      {/* Key features */}
      <section aria-labelledby="features-heading">
        <Reveal className="max-w-2xl space-y-2">
          <h2 id="features-heading" className={sectionTitleClass}>
            Key Features
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Backend capabilities are built and verified locally. The remaining
            work focuses on connecting them to the live frontend and completing
            the customer and admin interfaces.
          </p>
        </Reveal>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
              <p className={eyebrowClass}>
                <AmberDot />
                <span>Built &amp; tested</span>
              </p>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Backend endpoints and logic, verified locally.
              </p>
              <Stagger stagger={0.05} as="ul" className="mt-5 space-y-3">
                {caseStudy.builtFeatures.map((feature) => (
                  <StaggerItem
                    key={feature}
                    as="li"
                    lift
                    y={10}
                    className="flex items-start gap-3"
                  >
                    <AmberDot className="mt-2" />
                    <span className="text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                      {feature}
                    </span>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-[var(--amber)]/40 bg-[var(--bg-surface)] p-5 sm:p-6">
              <p className={eyebrowClass}>
                <AmberDot />
                <span>In progress</span>
              </p>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Current work; not yet complete or connected to the live site.
              </p>
              <Stagger stagger={0.05} as="ul" className="mt-5 space-y-3">
                {caseStudy.inProgress.map((item) => (
                  <StaggerItem
                    key={item}
                    as="li"
                    lift
                    y={10}
                    className="flex items-start gap-3"
                  >
                    <AmberDot className="mt-2" />
                    <span className="text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                      {item}
                    </span>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Architecture */}
      <section aria-labelledby="architecture-heading">
        <Reveal className="max-w-2xl space-y-2">
          <h2 id="architecture-heading" className={sectionTitleClass}>
            Architecture
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            A production-style foundation: a React frontend, an Express API, and
            a relational PostgreSQL database.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-6">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-8">
            <Stagger
              stagger={0.08}
              className="flex flex-col gap-3 md:flex-row md:items-stretch"
            >
              {caseStudy.architecture.map((layer, index) => (
                <Fragment key={layer.label}>
                  {index > 0 ? (
                    <div
                      aria-hidden="true"
                      className="flex shrink-0 items-center justify-center text-lg font-semibold text-[var(--amber-text)]"
                    >
                      <span className="hidden md:inline">→</span>
                      <span className="md:hidden">↓</span>
                    </div>
                  ) : null}
                  <StaggerItem y={12} className="min-w-0 flex-1">
                    <div className="flex h-full flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className={eyebrowClass}>
                          <AmberDot />
                          <span>{layer.label}</span>
                        </p>
                        {layer.status ? (
                          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                            {layer.status}
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
                        {layer.stack}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                        {layer.detail}
                      </p>
                    </div>
                  </StaggerItem>
                </Fragment>
              ))}
            </Stagger>

            {caseStudy.architectureNote ? (
              <p className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                {caseStudy.architectureNote}
              </p>
            ) : null}
          </div>
        </Reveal>
      </section>

      {/* Technical highlights */}
      <section aria-labelledby="highlights-heading">
        <Reveal className="max-w-2xl space-y-2">
          <h2 id="highlights-heading" className={sectionTitleClass}>
            Technical Highlights
          </h2>
        </Reveal>

        <Stagger
          stagger={0.06}
          className="mt-5 grid gap-4 sm:grid-cols-2"
        >
          {caseStudy.highlights.map((highlight) => (
            <StaggerItem
              key={highlight.title}
              y={12}
              lift
              className="h-full"
            >
              <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                <h3 className="flex items-start gap-2 text-base font-semibold text-[var(--text-primary)]">
                  <AmberDot className="mt-1.5" />
                  <span>{highlight.title}</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {highlight.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Challenges and learnings */}
      <section aria-labelledby="challenges-heading">
        <Reveal className="max-w-2xl space-y-2">
          <h2 id="challenges-heading" className={sectionTitleClass}>
            Challenges &amp; What I Learned
          </h2>
        </Reveal>

        <Stagger stagger={0.08} className="mt-5 space-y-4">
          {caseStudy.challenges.map((item, index) => (
            <StaggerItem key={item.title} y={12}>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-semibold text-[var(--amber-text)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Next steps */}
      <section aria-labelledby="next-steps-heading">
        <Reveal className="max-w-2xl space-y-2">
          <h2 id="next-steps-heading" className={sectionTitleClass}>
            Next Steps
          </h2>
        </Reveal>

        <Reveal delay={0.06} className="mt-5">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-7">
            <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Current phase and remaining work:
            </p>
            <Stagger stagger={0.05} as="ul" className="mt-4 space-y-3">
              {caseStudy.nextSteps.map((step) => (
                <StaggerItem
                  key={step}
                  as="li"
                  lift
                  y={10}
                  className="flex items-start gap-3"
                >
                  <AmberDot className="mt-2" />
                  <span className="text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                    {step}
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section
        aria-labelledby="cta-heading"
        className="rounded-2xl border border-[var(--amber)]/40 bg-[var(--bg-surface)] p-6 sm:p-8"
      >
        <Reveal className="space-y-4">
          <h2 id="cta-heading" className={sectionTitleClass}>
            See it live or start a conversation
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Explore the JMK Cleaners frontend, or get in touch if you&apos;re
            building something similar for your business.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <CaseStudyLinks
              liveUrl={project.liveUrl}
              repoUrl={project.repoUrl}
              liveLabel={project.liveLabel}
            />
            <ButtonLink href="/contact" variant="ghost" size="md">
              Discuss a project
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
