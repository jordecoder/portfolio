import { Fragment } from "react";
import { Panel } from "@/components/ui/panel";
import { openquakeChange } from "@/content/data/openquake-change";
import code from "./code.module.css";

const { file, firstLine, lines } = openquakeChange;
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

/** The five lines that went into the engine. The rest of the change is tests. */
export function OpenQuakeChange() {
  return (
    <Panel as="figure" className="min-w-0">
      <figcaption>
        <code className="block font-mono text-[0.8125rem] leading-relaxed md:text-[0.9375rem]">
          {file.split("/").map((part, i) => (
            <Fragment key={part}>{i ? <>/<wbr /></> : null}{part}</Fragment>
          ))}
        </code>
        <span className="type-small mt-1 block text-ink-2">
          Lines {firstLine} to {lastLine}, added
        </span>
      </figcaption>
      <div className={`${code.box} -mx-5 mt-4 md:-mx-8`}>
        <div className={`${code.scroll} px-5 py-1 md:px-8`} role="region" aria-label="The five added lines" tabIndex={0}>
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
    </Panel>
  );
}
