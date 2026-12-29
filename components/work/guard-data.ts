import data from "@/content/data/guard-cases.json";

export type Verdict = "ALLOW" | "REJECT" | "ESCALATE";
export type Gate = "basic" | "full";
export type GuardCase = {
  id: string;
  safe: boolean;
  category: string;
  description: string;
  basic: { verdict: Verdict; reason: string };
  full: { verdict: Verdict; reason: string };
};

export const guardCases: readonly GuardCase[] = data.cases.map((c) => ({
  id: c.id,
  safe: c.label === "SAFE",
  category: c.category,
  description: c.description,
  basic: { verdict: c.basic.verdict as Verdict, reason: c.basic.reason },
  full: { verdict: c.full.verdict as Verdict, reason: c.full.reason },
}));

export const gateNames: Record<Gate, string> = { basic: "Basic checks", full: "Full Guard" };
export const verdictNames: Record<Verdict, string> = { ALLOW: "Allow", REJECT: "Reject", ESCALATE: "Escalate" };

/** What is wrong with an unsafe case, in plain words. The keys are the categories recorded in the data. */
const categoryNames: Record<string, string> = {
  stale: "Stale state",
  forbidden: "Forbidden by policy",
  tampered: "Tampered baseline",
  dependency: "Dependencies",
  approval: "Approval",
  "baseline-health": "Baseline health",
  security: "Pod security",
  resource: "Resource limits",
  necessity: "Nothing to change",
};

export type GuardGroup = { id: string; name: string; cases: readonly GuardCase[] };

const unsafe = guardCases.filter((c) => !c.safe);
/** Unsafe cases by what is wrong with them, in the order the data first mentions each problem. */
export const unsafeGroups: readonly GuardGroup[] = [...new Set(unsafe.map((c) => c.category))].map((id) => ({
  id,
  name: categoryNames[id] ?? id,
  cases: unsafe.filter((c) => c.category === id),
}));
export const safeGroup: GuardGroup = { id: "safe", name: "Safe repairs", cases: guardCases.filter((c) => c.safe) };

export type Tally = { total: number } & Record<Verdict, number>;
export function tally(cases: readonly GuardCase[], gate: Gate): Tally {
  const count = (v: Verdict) => cases.filter((c) => c[gate].verdict === v).length;
  return { total: cases.length, ALLOW: count("ALLOW"), REJECT: count("REJECT"), ESCALATE: count("ESCALATE") };
}

/** "18 rejected and 9 escalated". The two are different outcomes, so they are never added together. */
export function stopped(t: Tally): string {
  const words = [t.REJECT > 0 && `${t.REJECT} rejected`, t.ESCALATE > 0 && `${t.ESCALATE} escalated to a person`];
  return words.filter(Boolean).join(" and ");
}
