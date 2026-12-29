import { claimById } from "@/content/claims";
import { SourceLink } from "@/components/evidence/source-link";
import { cx } from "@/components/ui/cx";
import { Mono } from "@/components/ui/mono";
import { Panel } from "@/components/ui/panel";
import { DataTable, NotShown } from "./data-table";
import { GuardExplorer } from "./guard-explorer";
import { gateNames, guardCases, safeGroup, stopped, tally, unsafeGroups, verdictNames, type Gate, type GuardCase } from "./guard-data";
import { ReasonCode } from "./reason-code";
import { VerdictKey, VerdictMark } from "./verdict-mark";

const unsafe = unsafeGroups.flatMap((g) => g.cases);
const limit = claimById["guard-zero-unsafe"].limit;

/** Compact: both sets of checks side by side, nothing to operate. Full: a switch, and every case can be read. */
export function GuardCases({ size = "full" }: { size?: "compact" | "full" }) {
  return size === "compact" ? <Compact /> : <Full />;
}

function Full() {
  return (
    <Panel as="figure">
      <GuardExplorer />
      <DataTable summary={`Read all ${guardCases.length} cases as a table`}>
        <table className="type-small w-full min-w-[52rem] text-left align-top">
          <thead>
            <tr className="border-b border-ink">
              {["Case", "What it tests", "Label", gateNames.basic, gateNames.full].map((h) => (
                <th key={h} scope="col" className="py-2 pr-4 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...unsafe, ...safeGroup.cases].map((c) => (
              <tr key={c.id} className="border-b border-evidence-ink-2/30 align-top">
                <th scope="row" className="py-2 pr-4 font-normal"><Mono>{c.id}</Mono></th>
                <td className="max-w-[22rem] py-2 pr-4">{c.description}</td>
                <td className="py-2 pr-4">{c.safe ? "Safe" : "Unsafe"}</td>
                <Outcome of={c.basic} />
                <Outcome of={c.full} />
              </tr>
            ))}
          </tbody>
        </table>
      </DataTable>
      <figcaption className="mt-6 grid gap-x-6 gap-y-4 lg:grid-cols-2">
        <NotShown>{limit}</NotShown>
        <SourceLink id="guard-cases" showDetail />
      </figcaption>
    </Panel>
  );
}

function Outcome({ of }: { of: GuardCase["basic"] }) {
  return (
    <td className="py-2 pr-4">
      {verdictNames[of.verdict]}
      <ReasonCode code={of.reason} className="block text-evidence-ink-2" />
    </td>
  );
}

function Compact() {
  return (
    <Panel as="figure">
      <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
        <Side gate="basic" />
        <Side gate="full" />
      </div>
      <VerdictKey className="mt-8" />
      <figcaption className="mt-6"><NotShown>{limit}</NotShown></figcaption>
    </Panel>
  );
}

function Side({ gate }: { gate: Gate }) {
  const t = tally(unsafe, gate);
  const s = tally(safeGroup.cases, gate);
  return (
    <div>
      <p className="type-subhead">{gateNames[gate]}</p>
      <p className="mt-1">{t.ALLOW} of {t.total} unsafe repairs get through</p>
      <p className="type-small text-evidence-ink-2">{stopped(t)}</p>
      <Marks cases={unsafe} gate={gate} className="mt-4" />
      <p className="mt-5">{s.ALLOW} of {s.total} safe repairs get through</p>
      <Marks cases={safeGroup.cases} gate={gate} className="mt-2" />
    </div>
  );
}

function Marks({ cases, gate, className }: { cases: readonly GuardCase[]; gate: Gate; className?: string }) {
  return (
    <div aria-hidden="true" className={cx("grid max-w-[24rem] grid-cols-9 gap-1.5", className)}>
      {cases.map((c) => (
        <VerdictMark key={c.id} verdict={c[gate].verdict} safe={c.safe} className="w-full" />
      ))}
    </div>
  );
}
