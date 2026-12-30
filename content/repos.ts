/** Shown in the repositories section. Live figures come from GitHub at request time (lib/github.ts); these are the fallback. */
export type RepoEntry = {
  repo: string; // owner/name
  title: string;
  what: string;
  role: string;
  language: string;
  lastPush: string; // ISO, snapshot
  work?: string;
  /** Where the row goes, when that is not the repository itself. */
  href?: string;
  kind: "own" | "team" | "contribution";
};
export const repos: readonly RepoEntry[] = [
  { repo: "jordecoder/internsearch", title: "InternSearch", what: "Internship pipeline, its monitoring, API and dashboard", role: "My own project", language: "Python", lastPush: "2026-12-29", work: "internsearch", kind: "own" },
  { repo: "sitwansuey/csc3104_sentinel", title: "Sentinel", what: "Kubernetes diagnosis and guarded recovery", role: "Team project: Guard, approvals, dashboard", language: "Python", lastPush: "2026-12-29", work: "sentinel", kind: "team" },
  { repo: "gem/oq-engine", title: "OpenQuake Engine", what: "Earthquake hazard and risk engine", role: "Contributor: 1 pull request merged", href: "https://github.com/gem/oq-engine/pull/12213", language: "Python", lastPush: "2026-12-29", work: "openquake", kind: "contribution" },
  { repo: "sitwansuey/inf2004_embedded_systems", title: "Line-following robot", what: "Real-time firmware for a two-wheeled robot", role: "Team project: motion control", language: "C", lastPush: "2026-11-25", work: "robot", kind: "team" },
  { repo: "run-llama/llama_index", title: "LlamaIndex", what: "Framework for building search over documents", role: "Contributor: pull request in review", href: "https://github.com/run-llama/llama_index/pull/24538", language: "Python", lastPush: "2026-11-27", work: "agentic-rag", kind: "contribution" },
  { repo: "jordecoder/work-samples", title: "Work samples", what: "Written case studies of internship work", role: "My own project", language: "Markdown", lastPush: "2026-11-07", work: "agentic-rag", kind: "own" },
  { repo: "jordecoder/Minimax", title: "Minimax", what: "Noughts and crosses opponent using the minimax algorithm", role: "My own project", language: "C", lastPush: "2026-01-30", kind: "own" },
];
