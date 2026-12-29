/** Shown in the repositories section. Live figures come from GitHub at request time (lib/github.ts); these are the fallback. */
export type RepoEntry = {
  repo: string; // owner/name
  title: string;
  what: string;
  role: string;
  language: string;
  lastPush: string; // ISO, snapshot
  tests?: string;
  work?: string;
  kind: "own" | "team" | "contribution";
};
export const repoSnapshotDate = "2026-12-29";
export const repos: readonly RepoEntry[] = [
  { repo: "jordecoder/internsearch", title: "internsearch", what: "Hourly internship pipeline, API and dashboard", role: "My own project", language: "Python", lastPush: "2026-12-29", tests: "145 tests", work: "internsearch", kind: "own" },
  { repo: "sitwansuey/csc3104_sentinel", title: "csc3104_sentinel", what: "Kubernetes diagnosis and guarded recovery", role: "Guard, approvals and dashboard", language: "Python", lastPush: "2026-12-29", work: "sentinel", kind: "team" },
  { repo: "gem/oq-engine", title: "oq-engine", what: "Earthquake hazard and risk engine", role: "Contributor, 1 merged pull request", language: "Python", lastPush: "2026-12-29", work: "openquake", kind: "contribution" },
  { repo: "sitwansuey/inf2004_embedded_systems", title: "inf2004_embedded_systems", what: "Firmware for a line-following robot", role: "Motion control", language: "C", lastPush: "2026-11-25", work: "robot", kind: "team" },
  { repo: "jordecoder/work-samples", title: "work-samples", what: "Written case studies of internship work", role: "My own project", language: "Markdown", lastPush: "2026-11-07", work: "agentic-rag", kind: "own" },
  { repo: "jordecoder/Minimax", title: "Minimax", what: "Noughts and crosses opponent using the minimax algorithm", role: "My own project", language: "C", lastPush: "2026-01-30", kind: "own" },
];
