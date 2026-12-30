/** Every public artefact the site can point at. Add a source here before citing it in a claim. */
export type SourceKind =
  | "commit"
  | "pull-request"
  | "document"
  | "repository"
  | "video"
  | "live"
  | "data"
  | "unlinked"; // nothing public to open: say so plainly

export type Source = {
  id: string;
  kind: SourceKind;
  title: string;
  /** What the visitor will see when they open it. One sentence. */
  detail: string;
  url?: string;
  /** Commit hash, PR number, file path. Machine-readable text, set in Commit Mono. */
  ref?: string;
  date?: string; // ISO
};

const SENT = "https://github.com/sitwansuey/csc3104_sentinel";
const SENT_PIN = `${SENT}/blob/509a07ff779cd6790e9bb1f92c8d2ecc1c18ec57`;
const BOT = "https://github.com/sitwansuey/inf2004_embedded_systems";
const BOT_PIN = `${BOT}/blob/d1795a29529ab33fc43524cc0909f9918d9bff68`;
const INT = "https://github.com/jordecoder/internsearch";
const INT_PIN = `${INT}/blob/78d9ee9114d7b6b76597a430144196d0ed52bba8`;
const WORK = "https://github.com/jordecoder/work-samples";

const list = [
  { id: "oq-pr", kind: "pull-request", title: "Pull request", detail: "The merged change, with the maintainer's review and merge.", url: "https://github.com/gem/oq-engine/pull/12213", ref: "gem/oq-engine#12213", date: "2026-11-30" },
  { id: "oq-commit", kind: "commit", title: "Commit", detail: "73 lines added across 5 files, most of them tests.", url: "https://github.com/gem/oq-engine/commit/68b8505387d99d845d0451d804440837360992b4", ref: "68b8505", date: "2026-11-30" },
  { id: "oq-followup", kind: "commit", title: "Maintainer's follow-up", detail: "The maintainer moved the change into the engine's own scenario damage test the same day.", url: "https://github.com/gem/oq-engine/commit/3d387db2013188e0fb50bf81431c6bbd9c5cd819", ref: "3d387db", date: "2026-11-30" },
  { id: "llama-pr", kind: "pull-request", title: "Pull request", detail: "Open and waiting for review. Not merged.", url: "https://github.com/run-llama/llama_index/pull/24538", ref: "run-llama/llama_index#24538", date: "2026-11-27" },

  { id: "sentinel-repo", kind: "repository", title: "Code", detail: "Team repository: code, tests, run evidence and a register of known limits.", url: SENT, ref: "sitwansuey/csc3104_sentinel" },
  { id: "guard-replay", kind: "document", title: "Replay results", detail: "Every planner and check level over the 74 replayed cases.", url: `${SENT_PIN}/docs/evaluation.md#recovery-decision-ablation-replay`, ref: "docs/evaluation.md", date: "2026-11-20" },
  { id: "guard-cases", kind: "data", title: "Test cases", detail: "Every case, its label and the reason expected from the Guard.", url: `${SENT_PIN}/data/experimentation/guard/v1/cases.json`, ref: "guard/v1/cases.json", date: "2026-11-04" },
  { id: "guard-commit", kind: "commit", title: "Commit", detail: "Adds the versioned cases and the script that scores them.", url: `${SENT}/commit/dcfdcb139d1e0f018ba71ef1ad33edbf926063d4`, ref: "dcfdcb1", date: "2026-11-04" },
  { id: "guard-readme", kind: "document", title: "Guard rules", detail: "Every rule and the reason code it returns.", url: `${SENT_PIN}/services/guard/README.md`, ref: "services/guard/README.md" },
  { id: "rca-report", kind: "document", title: "Run report", detail: "39 of 50 cases, with the score for chance, the confidence interval and why the team calls it exploratory.", url: `${SENT_PIN}/evidence/evaluation/rcaeval/strat50-ob/README.md`, ref: "strat50-ob/README.md", date: "2026-11-20" },
  { id: "dashboard-pr", kind: "pull-request", title: "Pull request", detail: "Adds the read-only dashboard over the incident journals.", url: `${SENT}/pull/82`, ref: "csc3104_sentinel#82", date: "2026-11-07" },

  { id: "approval-commit", kind: "commit", title: "Approval service", detail: "Adds the approval service, remote workers and their tests.", url: `${SENT}/commit/1285461053e22af5d701593512ef6d888ee26d65`, ref: "1285461", date: "2026-11-11" },

  { id: "intern-repo", kind: "repository", title: "Code", detail: "The pipeline, the API, the frontend and the tests.", url: INT, ref: "jordecoder/internsearch" },
  { id: "intern-live", kind: "live", title: "Live site", detail: "The public dashboard. It refreshes after every pipeline run.", url: "https://jordecoder.github.io/internsearch/", ref: "jordecoder.github.io/internsearch" },
  { id: "intern-history", kind: "data", title: "Data history", detail: "One commit per refresh. The totals on this site are recounted from it.", url: `${INT}/commits/main/docs/jobs.json`, ref: "docs/jobs.json", date: "2026-12-29" },
  { id: "intern-sources", kind: "repository", title: "Connectors", detail: "One connector for each job site: 11 in all.", url: `${INT}/tree/main/backend/sources`, ref: "backend/sources" },
  { id: "intern-agent", kind: "repository", title: "Agent code", detail: "The browser agent that pre-fills application forms.", url: `${INT}/tree/main/backend/agent`, ref: "backend/agent" },
  { id: "intern-tests", kind: "repository", title: "Tests", detail: "145 test functions in 20 files.", url: `${INT}/tree/main/backend/tests`, ref: "backend/tests" },
  { id: "intern-slo", kind: "document", title: "Objectives", detail: "The three objectives, how each is measured and why each target was chosen.", url: `${INT_PIN}/docs/slo.md#objectives`, ref: "docs/slo.md", date: "2026-12-30" },
  { id: "intern-baseline", kind: "document", title: "30-day figures", detail: "Run success, schedule coverage and data freshness over the last 30 days, beside the best 30 days on record.", url: `${INT_PIN}/docs/slo.md#baseline`, ref: "docs/slo.md", date: "2026-12-30" },
  { id: "intern-timer", kind: "document", title: "Hourly timer", detail: "The workflow that waits, starts the job, checks the live data and starts itself again.", url: `${INT_PIN}/.github/workflows/timer.yml`, ref: "timer.yml", date: "2026-12-30" },
  { id: "intern-monitoring", kind: "document", title: "Monitoring setup", detail: "What each part of the monitoring stack does, and how to run it.", url: `${INT_PIN}/monitoring/README.md`, ref: "monitoring/README.md", date: "2026-12-30" },
  { id: "intern-rules", kind: "document", title: "Alert rules", detail: "The burn-rate alerts, as Prometheus reads them.", url: `${INT_PIN}/monitoring/prometheus/rules.yml`, ref: "prometheus/rules.yml", date: "2026-12-30" },
  { id: "intern-alerts", kind: "document", title: "Alert design", detail: "Why the usual alert windows don't suit an hourly job, and the replay over past data.", url: `${INT_PIN}/docs/slo.md#alerts`, ref: "docs/slo.md", date: "2026-12-30" },

  { id: "robot-commit", kind: "commit", title: "First commit", detail: "My first version of the motor code: 401 lines added across 3 files.", url: `${BOT}/commit/05c43336790109fa4dc55f1e6069b7094ff09ad1`, ref: "05c4333", date: "2026-10-13" },
  { id: "robot-motion", kind: "document", title: "Design guide", detail: "The motor, PID and encoder design, its interfaces and its stop rules.", url: `${BOT_PIN}/app_program/subsystem2/README.md`, ref: "subsystem2/README.md" },
  { id: "robot-tests", kind: "repository", title: "Tests", detail: "Tests that run the control code on a computer, without the robot.", url: `${BOT}/tree/d1795a29529ab33fc43524cc0909f9918d9bff68/app_program/subsystem2/tests/host`, ref: "subsystem2/tests/host" },
  { id: "robot-video", kind: "video", title: "Obstacle video", detail: "The robot stops for an obstacle and drives around it.", url: "https://www.youtube.com/watch?v=SqGCaNN2gXc", ref: "SYS-04", date: "2026-11-20" },
  { id: "robot-video-line", kind: "video", title: "Line video", detail: "The robot following the line.", url: "https://youtu.be/MKfX71MbV-Y", ref: "SYS-03", date: "2026-11-20" },
  { id: "robot-repo", kind: "repository", title: "Code", detail: "Firmware, calibration records and the test logs.", url: BOT, ref: "sitwansuey/inf2004_embedded_systems" },

  { id: "rag-case", kind: "document", title: "Write-up", detail: "How the pipeline is staged and why. It leaves out client data and results.", url: `${WORK}/blob/main/case-studies/nvidia-agentic-rag/README.md`, ref: "nvidia-agentic-rag/README.md" },
  { id: "azendian-case", kind: "document", title: "Write-up", detail: "Requirements, data models, mappings and SQL ETL. It leaves out client schemas.", url: `${WORK}/blob/main/case-studies/azendian-analytics-platform/README.md`, ref: "azendian-analytics-platform/README.md" },

  { id: "no-public", kind: "unlinked", title: "No public link", detail: "On my résumé." },
] as const satisfies readonly Source[];

export type SourceId = (typeof list)[number]["id"];
export const sources: readonly Source[] = list;
export const sourceById = Object.fromEntries(list.map((s) => [s.id, s])) as Record<SourceId, Source>;
