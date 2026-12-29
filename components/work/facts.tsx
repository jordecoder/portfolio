import { Fragment, type ReactNode } from "react";
import { roles } from "@/content/resume";
import type { Work } from "@/content/work";
import { cx } from "@/components/ui/cx";

/** Lets a line break only between the parts, so "source-to-target" and "OpenQuake Engine" stay whole. */
function keepWords(text: string, between = " "): ReactNode {
  const parts = text.split(between);
  return parts.map((part, i) => (
    <Fragment key={i}>
      <span className="whitespace-nowrap">{part}{i < parts.length - 1 && between.trim()}</span>
      {i < parts.length - 1 && " "}
    </Fragment>
  ));
}

/** Who did what. "My part" always comes first and is always the strongest line. */
export function Facts({ work, stack = false, className, children }: { work: Work; stack?: boolean; className?: string; children?: ReactNode }) {
  const rest: [string, ReactNode][] = [
    // An employer isn't a team, so work done in a job says where instead.
    [roles.some((role) => role.org === work.team) ? "Where" : "Team", keepWords(work.team)],
    ["Dates", work.dates],
  ];
  if (stack) rest.push(["Built with", keepWords(work.stack.join(", "), ", ")]);
  return (
    <dl className={cx("grid content-start gap-x-6 gap-y-4", !stack && "grid-cols-2", className)}>
      <div className={stack ? undefined : "col-span-2"}>
        <dt className="type-small text-ink-2">My part</dt>
        <dd className="font-semibold text-balance">{keepWords(work.mine)}</dd>
      </div>
      {rest.map(([term, words]) => (
        <div key={term}>
          <dt className="type-small text-ink-2">{term}</dt>
          <dd className={term === "Built with" ? undefined : "text-balance"}>{words}</dd>
        </div>
      ))}
      {children}
    </dl>
  );
}
