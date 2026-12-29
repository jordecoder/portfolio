import { Fragment, type ReactNode } from "react";
import { cx } from "@/components/ui/cx";
import { roles } from "@/content/resume";
import type { Work } from "@/content/work";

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

/** Who did what. "My part" always comes first. */
export function Facts({ work, className }: { work: Work; className?: string }) {
  const facts: [string, ReactNode][] = [
    ["My part", keepWords(work.mine)],
    // An employer isn't a team, so work done in a job says where instead.
    [roles.some((role) => role.org === work.team) ? "Where" : "Team", keepWords(work.team)],
    ["Dates", work.dates],
    ["Built with", keepWords(work.stack.join(", "), ", ")],
  ];
  return (
    <dl className={cx("grid gap-x-12 gap-y-6 sm:grid-cols-2 lg:grid-cols-[4fr_3fr_2fr_4fr]", className)}>
      {facts.map(([term, words]) => (
        <div key={term}>
          <dt className="type-small text-trace">{term}</dt>
          <dd className="mt-1 text-pretty">{words}</dd>
        </div>
      ))}
    </dl>
  );
}
