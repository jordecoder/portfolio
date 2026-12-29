import { cx } from "@/components/ui/cx";
import { Panel } from "@/components/ui/panel";
import { TextLink } from "@/components/ui/text-link";
import { claimById } from "@/content/claims";
import { workBySlug } from "@/content/work";
import { SourceList } from "./source-link";

/** What stands behind one claim: every source, then what those sources do not show. */
export function EvidencePanel({
  claimId,
  caseStudy = false,
  newTab = false,
  className,
}: {
  claimId: string;
  /** Adds a link to the project's case study. Leave it off on the case study itself. */
  caseStudy?: boolean;
  newTab?: boolean;
  className?: string;
}) {
  const claim = claimById[claimId];
  if (!claim) return null;
  const project = caseStudy && claim.work ? workBySlug[claim.work] : undefined;
  return (
    <div className={cx("@container w-full", className)}>
      <Panel>
        <SourceList ids={claim.sources} showDetail newTab={newTab} />
        {claim.limit || project ? (
          <div className="type-small mt-5 grid gap-y-4 border-t border-evidence-ink-2/30 pt-5 pl-[1.875rem]">
            {claim.limit ? (
              <p className="max-w-[65ch]">
                <strong className="block font-semibold">What this does not show</strong>
                {claim.limit}
              </p>
            ) : null}
            {project ? (
              <p>
                <TextLink href={`/work/${project.slug}`} tone="evidence" className="-my-[0.7rem] inline-block py-[0.7rem] font-medium">
                  Open the case study<span className="sr-only">: {project.title}</span>
                </TextLink>
              </p>
            ) : null}
          </div>
        ) : null}
      </Panel>
    </div>
  );
}
