import { Fragment } from "react";
import { SourceList } from "@/components/evidence/source-link";
import { Panel } from "@/components/ui/panel";
import { cx } from "@/components/ui/cx";
import { openquakeChange } from "@/content/data/openquake-change";
import type { SourceId } from "@/content/sources";
import code from "./code.module.css";

const { file, firstLine, lines, source } = openquakeChange;
const lastLine = firstLine + lines.length - 1;

/** All five lines sit twelve spaces deep in the file. The excerpt starts where they do. */
const indent = Math.min(...lines.map((line) => line.length - line.trimStart().length));

/** Weight and tone do the work that colour usually does: the project's colour is kept for links. */
function Highlighted({ line }: { line: string }) {
  if (line.trimStart().startsWith("#")) return <span className={code.comment}>{line}</span>;
  return line.split(/\b(elif|and|pass)\b/).map((part, i) =>
    i % 2 ? <span key={i} className={code.keyword}>{part}</span> : <Fragment key={i}>{part}</Fragment>,
  );
}

export function OpenQuakeChange({
  className,
  sources = [source],
  limit,
}: {
  className?: string;
  sources?: readonly SourceId[];
  limit?: string;
}) {
  return (
    <Panel as="figure" className={cx("min-w-0", className)}>
      <figcaption>
        <code className="block font-mono text-[0.8125rem] leading-relaxed md:text-[0.9375rem]">
          {file.split("/").map((part, i) => (
            <Fragment key={part}>{i ? <>/<wbr /></> : null}{part}</Fragment>
          ))}
        </code>
        <span className="type-small block text-evidence-ink-2">
          Lines {firstLine} to {lastLine}, added
        </span>
      </figcaption>
      <div className={cx(code.box, "-mx-5 mt-2 md:-mx-6")}>
        <div className={cx(code.scroll, "px-5 py-2 md:px-6")} role="region" aria-label="The five added lines" tabIndex={0}>
          <pre className="font-mono">
            <code>
              {lines.map((line, i) => (
                <span key={i} className={code.line}>
                  <span aria-hidden="true" className={code.number}>{firstLine + i}</span>
                  <span aria-hidden="true" className={code.added}>+</span>
                  <span>
                    <Highlighted line={line.slice(indent)} />
                    {"\n"}
                  </span>
                </span>
              ))}
            </code>
          </pre>
        </div>
      </div>
      <div className="@container mt-6">
        <SourceList ids={sources} showDetail />
      </div>
      {limit ? (
        <p className="type-small mt-5 border-t border-evidence-ink-2/30 pt-5 pl-[1.875rem]">
          <strong className="block font-semibold">What this does not show</strong>
          <span className="block max-w-[65ch]">{limit}</span>
        </p>
      ) : null}
    </Panel>
  );
}
