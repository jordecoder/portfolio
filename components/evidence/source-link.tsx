import { cx } from "@/components/ui/cx";
import { SourceIcon } from "@/components/ui/icons";
import { sourceById, type Source, type SourceId } from "@/content/sources";

/** Links to the public work behind a claim, one small button each. Sources with nothing to open are left out. */
export function SourceChips({
  ids,
  about,
  newTab = false,
  className,
}: {
  ids: readonly SourceId[];
  /** Names the subject for screen readers, because many links here say "Code" or "Tests". */
  about: string;
  /** Only for /fit, where leaving the page would lose the pasted text. */
  newTab?: boolean;
  className?: string;
}) {
  const open = ids.map((id): Source => sourceById[id]).filter((s) => s.url);
  if (open.length === 0) return null;
  return (
    <ul className={cx("flex flex-wrap gap-2", className)}>
      {open.map((s) => (
        <li key={s.id}>
          <a
            href={s.url}
            title={s.detail}
            target={newTab ? "_blank" : undefined}
            rel={newTab ? "noopener" : undefined}
            className="press type-small inline-flex min-h-11 items-center gap-2 rounded-full bg-(--chip,var(--tint)) px-4 font-medium text-trace fine-hover:bg-tone-1 lg:pointer-fine:min-h-9 lg:pointer-fine:px-3.5"
          >
            <SourceIcon kind={s.kind} />
            {s.title}
            <span className="sr-only">: {about}{newTab ? " (opens in a new tab)" : ""}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
