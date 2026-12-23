import { ButtonLink } from "@/components/ui/ButtonLink";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

// Live demo/site and source repository action buttons for a case study.
interface CaseStudyLinksProps {
  liveUrl?: string;
  repoUrl?: string;
  liveLabel?: string;
}

export function CaseStudyLinks({
  liveUrl,
  repoUrl,
  liveLabel = "Live demo",
}: CaseStudyLinksProps) {
  if (!liveUrl && !repoUrl) {
    return (
      <p className="text-sm text-[var(--text-muted)]">
        Live deployment and repository links will be added once published.
      </p>
    );
  }

  return (
    <Stagger stagger={0.06} className="flex flex-wrap gap-3">
      {liveUrl ? (
        <StaggerItem>
          <ButtonLink href={liveUrl} variant="primary" size="md" external>
            {liveLabel}
          </ButtonLink>
        </StaggerItem>
      ) : null}
      {repoUrl ? (
        <StaggerItem>
          <ButtonLink href={repoUrl} variant="ghost" size="md" external>
            GitHub
          </ButtonLink>
        </StaggerItem>
      ) : null}
    </Stagger>
  );
}
