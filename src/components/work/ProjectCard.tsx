import Image from "next/image";
import Link from "next/link";
import type { Project, ProjectStatus } from "@/data/projects";
import TiltCard from "@/components/motion/TiltCard";
import { AmberDot } from "@/components/ui/AmberDot";
import { Badge } from "@/components/ui/Badge";

const statusBadgeLabels: Partial<Record<ProjectStatus, string>> = {
  "in-progress": "In progress",
  concept: "Concept project",
};

// Project card linking to the full /work/[slug] case study, showing status tags and optional external links.
interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const statusLabel = project.badgeLabel ?? statusBadgeLabels[project.status];

  return (
    <article className="h-full">
      <TiltCard className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors duration-300 hover:border-[var(--amber)]/70">
        <Link
          href={`/work/${project.slug}`}
          className="relative block aspect-[2/1] overflow-hidden rounded-t-2xl border-b border-[var(--border-subtle)] bg-[var(--bg-page)]"
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority={priority}
            loading={priority ? undefined : "lazy"}
            sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 560px"
            className="object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          />
        </Link>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
              <Link
                href={`/work/${project.slug}`}
                className="transition-colors hover:text-[var(--amber-text)]"
              >
                {project.title}
              </Link>
            </h3>

            {statusLabel ? <Badge variant="status">{statusLabel}</Badge> : null}
          </div>

          <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {project.tagline}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.slice(0, 4).map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[var(--amber-text)] transition-colors hover:underline underline-offset-4"
            >
              <AmberDot />
              <span>Read case study</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>

            {project.liveUrl || project.repoUrl ? (
              <div className="flex flex-wrap items-center gap-2">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[var(--amber)] bg-[var(--amber)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:brightness-105"
                  >
                    {project.liveLabel ?? "Live demo"}
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--amber)] hover:text-[var(--amber-text)]"
                  >
                    GitHub
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </TiltCard>
    </article>
  );
}
