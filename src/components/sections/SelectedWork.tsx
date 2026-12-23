import { getFeaturedProjects } from "@/data/projects";
import Reveal from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/work/ProjectCard";

// Featured project cards section on the Home page (#work).
export function SelectedWork() {
  const featuredProjects = getFeaturedProjects();

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="work-heading"
          title="Selected work"
          description="Recent web apps and web3 builds engineered for clarity, speed, and reliability."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={index * 0.1}
              className="h-full"
            >
              <ProjectCard project={project} priority={index === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
