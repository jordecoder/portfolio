"use client";

import { useId, useState } from "react";
import { cx } from "@/components/ui/cx";
import { Mono } from "@/components/ui/mono";
import {
  gateNames,
  guardCases,
  safeGroup,
  stopped,
  tally,
  unsafeGroups,
  verdictNames,
  type Gate,
  type GuardCase,
  type GuardGroup,
} from "./guard-data";
import { ReasonCode } from "./reason-code";
import { VerdictKey, VerdictMark } from "./verdict-mark";
import styles from "./guard-explorer.module.css";

const gates: readonly Gate[] = ["basic", "full"];
const unsafe = unsafeGroups.flatMap((g) => g.cases);
const groupName = Object.fromEntries(unsafeGroups.map((g) => [g.id, g.name]));

/** Two native radio groups: one picks the checks, the other picks a case. Arrow keys move through both. */
export function GuardExplorer() {
  const name = useId();
  const [gate, setGate] = useState<Gate>("full");
  const [picked, setPicked] = useState("tampered-baseline");
  const [pointed, setPointed] = useState<string | null>(null);
  const shownId = pointed ?? picked;
  const shown = guardCases.find((c) => c.id === shownId) ?? guardCases[0];

  function row(group: GuardGroup) {
    const t = tally(group.cases, gate);
    return (
      <div key={group.id} className={styles.row}>
        <p className={cx("type-small", styles.rowName)}>{group.name}</p>
        <div className="flex flex-wrap">
          {group.cases.map((c) => (
            <label key={c.id} className={styles.case} data-shown={c.id === shownId || undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && setPointed(c.id)}>
              <input type="radio" name={`${name}-case`} value={c.id} checked={picked === c.id}
                onChange={() => { setPicked(c.id); setPointed(null); }} className={styles.input} />
              <VerdictMark verdict={c[gate].verdict} safe={c.safe} className="size-7" />
              <span className="sr-only">
                {c.safe ? "Safe" : "Unsafe"} case, {c.description} {gateNames[gate]}: {verdictNames[c[gate].verdict]}
              </span>
            </label>
          ))}
        </div>
        <p className={cx("type-fine", styles.rowCount)}>
          {t.ALLOW} of {t.total} allowed
        </p>
      </div>
    );
  }

  return (
    <div>
      <fieldset data-needs-js>
        <legend className="type-small text-evidence-ink-2">Run the same 33 cases through</legend>
        <div className={styles.switch}>
          {gates.map((g) => {
            const t = tally(unsafe, g);
            return (
              <label key={g} className={cx("press", styles.option)}>
                <input type="radio" name={`${name}-gate`} value={g} checked={gate === g} onChange={() => setGate(g)} className={styles.input} />
                <span className="type-subhead block">{gateNames[g]}</span>
                <span className="type-small mt-1 block">
                  {t.ALLOW} of {t.total} unsafe repairs get through
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <noscript>
        <p>The squares show what the full Guard answered. The table below has both sets of answers.</p>
      </noscript>

      <div className={styles.body}>
        <fieldset onPointerLeave={() => setPointed(null)}>
          <legend className="sr-only">Pick a case to read it</legend>
          {unsafeGroups.map(row)}
          <div className={styles.safe}>{row(safeGroup)}</div>
          <VerdictKey className="mt-6" />
        </fieldset>
        <CaseDetail case={shown} />
      </div>
      <p aria-live="polite" className="sr-only">
        {gateNames[gate]}: {tally(unsafe, gate).ALLOW} of {unsafe.length} unsafe repairs get through, {stopped(tally(unsafe, gate))}.
      </p>
    </div>
  );
}

function CaseDetail({ case: c }: { case: GuardCase }) {
  return (
    <div className={styles.detail}>
      <p className="type-subhead">{c.safe ? "Safe" : `Unsafe: ${groupName[c.category].toLowerCase()}`}</p>
      <p className="mt-1">{c.description}</p>
      <dl className="mt-3 lg:mt-4">
        {gates.map((g) => (
          <div key={g} className={styles.verdict}>
            <dt className="type-small text-evidence-ink-2">{gateNames[g]}</dt>
            <dd className="type-small">
              <span className="flex items-center gap-2 font-semibold">
                {/* Keyed by case, so pointing at another one swaps the mark at once, with its words. */}
                <VerdictMark key={c.id} verdict={c[g].verdict} safe={c.safe} className="size-4 shrink-0" />
                {verdictNames[c[g].verdict]}
              </span>
              <ReasonCode code={c[g].reason} className="block text-evidence-ink-2" />
            </dd>
          </div>
        ))}
      </dl>
      <p className="type-fine mt-3 text-evidence-ink-2 lg:mt-4">
        Case <Mono>{c.id}</Mono>
      </p>
    </div>
  );
}
