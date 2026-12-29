"use client";

import { useId, useState, type CSSProperties } from "react";
import { cx } from "@/components/ui/cx";
import { Panel } from "@/components/ui/panel";
import { gateNames, guardCases, safeGroup, tally, unsafeGroups, verdictNames, type Gate, type GuardCase } from "./guard-data";
import { VerdictKey, VerdictMark } from "./verdict-mark";
import styles from "./guard-explorer.module.css";

const gates: readonly Gate[] = ["basic", "full"];
const unsafe = unsafeGroups.flatMap((g) => g.cases);

/** Two native radio groups: one picks the checks, the other picks a case. Arrow keys move through both. */
export function GuardExplorer() {
  const name = useId();
  const [gate, setGate] = useState<Gate>("full");
  const [picked, setPicked] = useState("tampered-baseline");
  const [pointed, setPointed] = useState<string | null>(null);
  const shown = guardCases.find((c) => c.id === (pointed ?? picked)) ?? guardCases[0];
  const through = tally(unsafe, gate).ALLOW;

  const squares = (cases: readonly GuardCase[]) => (
    <div className={styles.squares}>
      {cases.map((c, i) => (
        <label key={c.id} className={styles.case} data-shown={c.id === shown.id || undefined} style={{ "--i": i % 9 } as CSSProperties}
          onPointerEnter={(e) => e.pointerType === "mouse" && setPointed(c.id)}>
          <input type="radio" name={`${name}-case`} value={c.id} checked={picked === c.id}
            onChange={() => { setPicked(c.id); setPointed(null); }} className={styles.input} />
          <VerdictMark verdict={c[gate].verdict} safe={c.safe} className="size-full" />
          <span className="sr-only">
            {c.safe ? "Safe" : "Unsafe"} repair, {c.description} {gateNames[gate]}: {verdictNames[c[gate].verdict]}
          </span>
        </label>
      ))}
    </div>
  );

  return (
    <Panel as="figure">
      <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <fieldset onPointerLeave={() => setPointed(null)}>
          <legend className="sr-only">Pick a repair to read it</legend>
          <p className="type-small">27 unsafe repairs</p>
          {squares(unsafe)}
          <p className="type-small mt-5">6 safe repairs</p>
          {squares(safeGroup.cases)}
          <VerdictKey className="mt-6" />
        </fieldset>

        <div className="max-lg:order-first">
          <fieldset data-needs-js>
            <legend className="sr-only">Checks to run</legend>
            <div className={styles.switch} data-gate={gate}>
              {gates.map((g) => (
                <label key={g} className={cx("type-small", styles.option)}>
                  <input type="radio" name={`${name}-gate`} value={g} checked={gate === g} onChange={() => setGate(g)} className={styles.input} />
                  {gateNames[g]}
                </label>
              ))}
            </div>
          </fieldset>
          <p aria-live="polite" className="mt-6 flex items-baseline gap-3">
            <span key={gate} className={cx("type-display text-trace", styles.swap)}>{through}</span>
            <span>of 27 unsafe repairs get through</span>
          </p>
          <div className="mt-8 min-h-[9.5rem] max-lg:hidden">
            <CaseDetail case={shown} />
          </div>
        </div>
        <div className="lg:hidden"><CaseDetail case={shown} /></div>
      </div>
    </Panel>
  );
}

function CaseDetail({ case: c }: { case: GuardCase }) {
  return (
    <>
      <p className="font-semibold">{c.description}</p>
      <dl className="mt-3 grid gap-y-1">
        {gates.map((g) => (
          <div key={g} className="type-small grid grid-cols-[7rem_1fr] items-center">
            <dt className="text-ink-2">{gateNames[g]}</dt>
            <dd className="flex items-center gap-2">
              {/* Keyed by case, so pointing at another one swaps the mark at once, with its words. */}
              <VerdictMark key={c.id} verdict={c[g].verdict} safe={c.safe} className="size-4 shrink-0" />
              {verdictNames[c[g].verdict]}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
