import type { ReactNode } from "react";
import { SourceChips } from "@/components/evidence/source-link";
import type { FitRow as Row } from "@/lib/search";
import { FitMark } from "./fit-key";

/** One requirement in the advert's own words, and what covers it. */
export function FitRow({ row }: { row: Row }) {
  const { matches, skills, missing, status, partial } = row;
  // A matched result already names its skills, so don't list them again.
  const shown = matches.flatMap((m) => m.claim.skills);
  const listed = skills.filter((s) => !shown.includes(s));

  return (
    <li className="grid gap-x-10 gap-y-4 rounded-[14px] py-5 lg:grid-cols-12">
      <div className="flex gap-4 lg:col-span-5">
        <FitMark status={status} partly={partial} />
        <div className="max-w-[56ch] [overflow-wrap:anywhere]">
          <p><Marked row={row} /></p>
          {partial ? <p className="type-small mt-0.5 text-ink-2">Partly covered</p> : null}
        </div>
      </div>
      <div className="grid content-start gap-y-5 pl-11 lg:col-span-7 lg:pl-0">
        {matches.map(({ claim }) => (
          <div key={claim.id} data-hue={claim.work}>
            <p className="font-medium">{claim.short}</p>
            <SourceChips ids={claim.sources} about={claim.short} newTab className="mt-2" />
          </div>
        ))}
        {listed.length > 0 ? <p>{listed.join(", ")} <span className="text-ink-2">on my résumé</span></p> : null}
        {missing.length > 0 ? <p className="text-ink-2">Not found: {missing.join(", ")}</p> : null}
        {matches.length + skills.length + missing.length === 0 ? <p className="text-ink-2">This line names no skill the search knows.</p> : null}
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
