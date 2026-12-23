import Reveal from "@/components/motion/Reveal";

// Section heading with a clean title and optional one-line description.
interface SectionHeadingProps {
  title: string;
  description?: string;
  id?: string;
}

export function SectionHeading({ title, description, id }: SectionHeadingProps) {
  return (
    <Reveal className="max-w-2xl space-y-2.5">
      <h2
        id={id}
        className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] md:text-3xl lg:text-[2.125rem]"
      >
        {title}
      </h2>
      {description ? (
        <p className="text-base text-[var(--text-muted)] md:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
