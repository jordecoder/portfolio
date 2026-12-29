import { cx } from "@/components/ui/cx";
import { SourceIcon } from "@/components/ui/icons";
import { Mono } from "@/components/ui/mono";
import { sourceById, type Source, type SourceId } from "@/content/sources";
import { formatDate } from "@/lib/format";

/** A link to one source, worded as the source's own title. A source with nothing public to open is plain text. */
export function SourceLink({
  id,
  showDetail = false,
  newTab = false,
  className,
}: {
  id: SourceId;
  showDetail?: boolean;
  /** Only for /fit, where leaving the page would lose the pasted text. */
  newTab?: boolean;
  className?: string;
}) {
  const source: Source = sourceById[id];
  return (
    <span className={cx("type-small", className)}>
      {source.url ? (
        // Padding and margin cancel out: a 44px target without a taller row.
        <a
          href={source.url}
          target={newTab ? "_blank" : undefined}
          rel={newTab ? "noopener" : undefined}
          className="text-link -my-[0.7rem] inline-block py-[0.7rem] font-medium text-trace"
        >
          {source.title}
          {newTab ? <span className="sr-only"> (opens in a new tab)</span> : null}
        </a>
      ) : (
        <span className="text-absent">{source.title}</span>
      )}
      {showDetail ? <span className="block">{source.detail}</span> : null}
    </span>
  );
}

/** Sources in the order the claim cites them. With `showDetail`, each says what you will see, and its reference and date. */
export function SourceList({
  ids,
  showDetail = false,
  newTab = false,
  className,
}: {
  ids: readonly SourceId[];
  showDetail?: boolean;
  newTab?: boolean;
  className?: string;
}) {
  return (
    <ul className={cx("grid", showDetail ? "gap-y-5" : "gap-y-2", className)}>
      {ids.map((id) => {
        const { kind, ref, date }: Source = sourceById[id];
        return (
          <li key={id} data-source className="relative grid grid-cols-[1.125rem_minmax(0,1fr)] gap-x-3 @2xl:grid-cols-[1.125rem_minmax(0,1fr)_minmax(0,14rem)]">
            <SourceIcon kind={kind} className="mt-[0.15rem] text-evidence-ink-2" />
            <SourceLink id={id} showDetail={showDetail} newTab={newTab} />
            {showDetail && (ref || date) ? (
              <span className="type-small col-start-2 mt-1 text-evidence-ink-2 @2xl:col-start-3 @2xl:mt-0">
                {ref ? <Mono className="block">{ref}</Mono> : null}
                {date ? <time dateTime={date} className="block">{formatDate(date)}</time> : null}
              </span>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
