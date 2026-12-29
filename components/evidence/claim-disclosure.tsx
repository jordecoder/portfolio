import { cx } from "@/components/ui/cx";
import { claimById } from "@/content/claims";
import { sourceById } from "@/content/sources";
import { workBySlug } from "@/content/work";
import styles from "./claim-disclosure.module.css";
import { EvidencePanel } from "./evidence-panel";

export type ClaimDisclosureProps = {
  claimId: string;
  form?: "text" | "short";
  /** Replaces the claim's own wording, for a résumé bullet that cites it. */
  label?: string;
  /** Names the project, because some claims start with "It". Turn it off on the project's own page. */
  showWork?: boolean;
  defaultOpen?: boolean;
  /** Only for /fit. */
  newTab?: boolean;
  className?: string;
};

/**
 * A claim you can open. Closed, it says how many sources it has. Open, a line
 * runs from the claim to each source and stops there: the limit sits past its end.
 * A claim with nothing public to open is plain text and says so.
 */
export function ClaimDisclosure({ claimId, form = "text", label, showWork = true, defaultOpen = false, newTab = false, className }: ClaimDisclosureProps) {
  const claim = claimById[claimId];
  if (!claim) return null;
  const sources = claim.sources.map((id) => sourceById[id]);
  const project = showWork && claim.work ? workBySlug[claim.work].title : undefined;
  const words = (
    <>
      <span className={styles.claim}>{label ?? claim[form]}</span>
      {project ? <span className={cx("type-small text-ink-2", styles.project)}>{project}</span> : null}
    </>
  );

  if (sources.every((s) => !("url" in s))) {
    return (
      <div data-hue={claim.work} className={cx("@container w-full", className)}>
        <div className={styles.row}>
          {words}
          <span className={cx("type-small text-absent", styles.count)}>No public link</span>
          <span className={cx("type-small max-w-[55ch] text-pretty text-ink-2", styles.absence)}>{sources[0].detail}</span>
        </div>
      </div>
    );
  }

  return (
    <details data-hue={claim.work} open={defaultOpen} className={cx("@container w-full", styles.disclosure, className)}>
      <summary className={styles.row}>
        <span aria-hidden="true" className={styles.mark} />
        {words}
        <span className={cx("type-small font-medium text-trace", styles.count)}>
          {sources.length} {sources.length === 1 ? "source" : "sources"}
        </span>
      </summary>
      <div className={styles.panel}>
        <EvidencePanel claimId={claimId} caseStudy={showWork} newTab={newTab} />
      </div>
    </details>
  );
}
