import { services } from "@/data/services";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { AmberDot } from "@/components/ui/AmberDot";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Two-column services overview on the Home page (#services) with outcome bullets.
export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="services-heading"
          title="Services"
          description="Practical engineering built around business outcomes and long-term maintainability."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal
              key={service.id}
              delay={index * 0.1}
              className="h-full"
            >
              <div className="flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-[border-color,transform] duration-150 ease-out hover:-translate-y-0.5 hover:border-[var(--amber)]/50 sm:p-8">
                <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  {service.summary}
                </p>

                <Stagger
                  as="ul"
                  stagger={0.05}
                  className="mt-6 space-y-3.5 border-t border-[var(--border-subtle)] pt-6"
                >
                  {service.bullets.map((bullet) => (
                    <StaggerItem
                      key={bullet}
                      as="li"
                      lift
                      className="flex items-start gap-3"
                    >
                      <AmberDot className="mt-2" />
                      <span className="text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                        {bullet}
                      </span>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
