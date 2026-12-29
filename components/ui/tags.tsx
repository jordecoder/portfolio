import { cx } from "./cx";

/** Skill names, the words a recruiter searches for. */
export function Tags({ of, className }: { of: readonly string[]; className?: string }) {
  return (
    <ul aria-label="Built with" className={cx("flex flex-wrap gap-1.5", className)}>
      {of.map((name) => <li key={name} className="type-fine rounded-full bg-tint px-2.5 py-0.5 text-trace">{name}</li>)}
    </ul>
  );
}
