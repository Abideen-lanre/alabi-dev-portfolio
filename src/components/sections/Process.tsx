import { processSteps } from "@/data/services";
import Reveal from "@/components/motion/Reveal";
import { AmberDot } from "@/components/ui/AmberDot";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Four-step client delivery process on the Home page.
export function Process() {
  return (
    <section
      aria-labelledby="process-heading"
      className="border-t border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="process-heading"
          title="How we work together"
          description="A clear four-step process from first call to launch."
        />

        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item, index) => (
            <li key={item.step} className="h-full">
              <Reveal delay={index * 0.1} className="h-full">
                <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-[border-color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-[var(--amber)]/50">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--amber-text)]">
                    <AmberDot />
                    <span>STEP {item.step}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
