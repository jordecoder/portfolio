import type { ReactNode } from "react";
import { ClaimDisclosure } from "@/components/evidence/claim-disclosure";
import ledger from "@/components/evidence/claim-disclosure.module.css";
import { cx } from "@/components/ui/cx";
import type { FitRow as Row } from "@/lib/search";
import styles from "./fit-row.module.css";

/** One requirement in the advert's own words, and a line to everything found for it. */
export function FitRow({ row }: { row: Row }) {
  const { matches, skills, missing } = row;
  // Claims with nothing public behind them already say so, so don't list their skills again.
  const shown = matches.flatMap((m) => m.claim.skills);
  const listed = skills.filter((s) => !shown.includes(s));
  const silent = matches.length + skills.length + missing.length === 0;

  return (
    <li className="grid gap-y-2 border-t border-rule py-4 lg:grid-cols-12 lg:gap-x-6 lg:py-2">
      <div className="lg:col-span-5 lg:py-3">
        <p className="max-w-[60ch] [overflow-wrap:anywhere]">
          <Marked row={row} />
        </p>
        {row.partial ? <p className="type-small mt-1 text-ink-2">Covered in part</p> : null}
      </div>
      <ul className={cx("lg:col-span-7", styles.found)}>
        {matches.map(({ claim }) => {
          const isPublic = !claim.sources.includes("no-public");
          return (
            <li key={claim.id} data-found={isPublic ? "evidence" : "unlinked"}>
              <ClaimDisclosure claimId={claim.id} form="short" newTab />
            </li>
          );
        })}
        {listed.length > 0 ? (
          <Item found="unlinked" status={<span className="text-absent">No public link</span>}>{listed.join(", ")}</Item>
        ) : null}
        {missing.length > 0 ? <Item found="none" status="No match found">{missing.join(", ")}</Item> : null}
        {silent ? <Item found="none" status="No match found">This line names no skill the search knows.</Item> : null}
      </ul>
    </li>
  );
}

/** Same ledger as a claim, so what is missing carries the same weight as what is there. */
function Item({ found, status, children }: { found: "unlinked" | "none"; status: ReactNode; children: ReactNode }) {
  return (
    <li data-found={found} className="@container">
      <div className={ledger.row}>
        <span className={cx(ledger.claim, "[overflow-wrap:anywhere]")}>{children}</span>
        <span className={cx("type-small", ledger.count)}>{status}</span>
      </div>
    </li>
  );
}

/** The requirement, word for word, with the words the search picked out in bold. */
function Marked({ row: { requirement, marks } }: { row: Row }) {
  const parts: ReactNode[] = [];
  let at = 0;
  for (const m of marks) {
    if (m.start < at) continue;
    parts.push(requirement.slice(at, m.start), <strong key={m.start} className="font-semibold">{requirement.slice(m.start, m.end)}</strong>);
    at = m.end;
  }
  return [...parts, requirement.slice(at)];
}
