import type { ReactNode } from "react";
import { cx } from "@/components/ui/cx";
import { Panel } from "@/components/ui/panel";
import { claims } from "@/content/claims";
import type { Answer } from "@/lib/search";

/** "Java", "Java and Go", "Java, Go and Rust". Quoted when the words are the reader's own. */
export function inWords(list: readonly string[], joiner = "and", quoted = false): string {
  const items = quoted ? list.map((t) => `“${t}”`) : [...list];
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} ${joiner} ${items.at(-1)}`;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** The working behind an answer: what each stage was given and what it passed on. */
export function AskEvidenceStages({ result, className }: { result: Answer; className?: string }) {
  const { rewritten, dropped, swapped, retrieved, kept, threshold, missing } = result;
  const out = retrieved.length - kept.length;

  return (
    <Panel as="section" className={className}>
      <h3 className="type-small font-semibold">How it got there</h3>
      <ol className="type-small mt-4">
        <Stage name="Rewrite">
          <p className="font-medium [overflow-wrap:anywhere]">{rewritten.length > 0 ? rewritten.join(", ") : "No search terms left"}</p>
          {swapped.length > 0 ? <Note>Read {swapped.map((s) => `“${s.from}” as ${s.to}`).join(", ")}.</Note> : null}
          {dropped.length > 0 ? <Note>Left out {inWords(dropped, "and", true)}.</Note> : null}
        </Stage>

        <Stage name="Retrieve">
          <p>
            {retrieved.length} of {claims.length} claims share a term.
            {retrieved.length > 0 ? " Each scores by how much of the question it covers." : ""}
          </p>
          {retrieved.length > 0 ? (
            <ul className="mt-2">
              {retrieved.map(({ claim, score }) => (
                <li key={claim.id} className="flex items-baseline justify-between gap-4 py-0.5">
                  <span>{claim.short}</span>
                  <span>{score.toFixed(2)}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </Stage>

        <Stage name="Filter">
          {retrieved.length > 0 ? (
            <>
              <p>
                The cut-off is {threshold.toFixed(2)}. {kept.length === 0 ? "None stay" : `${kept.length} ${kept.length === 1 ? "stays" : "stay"}`}, {out === 0 ? "none go" : `${out} ${out === 1 ? "goes" : "go"}`}.
              </p>
              <Scores result={result} />
            </>
          ) : (
            <p>Nothing to filter.</p>
          )}
        </Stage>

        <Stage name="Check">
          {kept.length === 0 ? (
            <p>Not enough. Nothing got through.</p>
          ) : missing.length > 0 ? (
            <p className="[overflow-wrap:anywhere]">Enough for part of it. Not covered: {missing.join(", ")}.</p>
          ) : (
            <p>Enough. Every main term is covered.</p>
          )}
        </Stage>

        <Stage name={kept.length > 0 ? "Answer" : "Decline"}>
          <p>{kept.length > 0 ? `Quote ${plural(kept.length, "claim")}, with sources and limits.` : "Say so instead of guessing."}</p>
        </Stage>
      </ol>
    </Panel>
  );
}

function Stage({ name, children }: { name: string; children: ReactNode }) {
  return (
    <li className="grid gap-x-4 gap-y-1 border-t border-evidence-ink-2/30 py-3 last:pb-0 sm:grid-cols-[5rem_minmax(0,1fr)]">
      <h4 className="font-semibold">{name}</h4>
      <div>{children}</div>
    </li>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="mt-0.5 text-evidence-ink-2 [overflow-wrap:anywhere]">{children}</p>;
}

/** Every score on a line from 0 to 1, stacked where they tie, with the cut-off drawn through. The list above has the numbers. */
function Scores({ result: { retrieved, kept, threshold } }: { result: Answer }) {
  const stacks = new Map<number, number>();
  const dots = retrieved.map((m, i) => {
    const level = stacks.get(m.score) ?? 0;
    stacks.set(m.score, level + 1);
    return { id: m.claim.id, x: m.score, level, stays: i < kept.length };
  });
  const at = (x: number) => `${x * 100}%`;
  return (
    <div aria-hidden="true" className="type-fine mx-2 mt-3 mb-1 max-w-[20rem]">
      <div className="relative border-b border-evidence-ink-2" style={{ height: `${Math.max(...stacks.values()) * 11 + 6}px` }}>
        <span className="absolute top-0 -bottom-1.5 -ml-px w-0.5 bg-ink" style={{ left: at(threshold) }} />
        {dots.map((d) => (
          <span
            key={d.id}
            className={cx("absolute -ml-1 size-2 rounded-full border", d.stays ? "border-trace bg-trace" : "border-evidence-ink-2 bg-evidence")}
            style={{ left: at(d.x), bottom: `${3 + d.level * 11}px` }}
          />
        ))}
      </div>
      <div className="relative mt-1.5 h-5 text-evidence-ink-2">
        <span className="absolute -translate-x-1/2">0</span>
        <span className="absolute -translate-x-1/2 text-ink" style={{ left: at(threshold) }}>{threshold.toFixed(2)}</span>
        <span className="absolute left-full -translate-x-1/2">1</span>
      </div>
    </div>
  );
}
