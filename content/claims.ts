import type { SourceId } from "./sources";

export type Claim = {
  id: string;
  /** Full sentence, first person implied. */
  text: string;
  /** The short form used in the hero map and in search results. */
  short: string;
  sources: readonly SourceId[];
  /** What the evidence does NOT show. Always displayed with the evidence. */
  limit?: string;
  skills: readonly string[];
  work?: WorkSlug;
};

export type WorkSlug = "sentinel" | "openquake" | "internsearch" | "robot" | "agentic-rag" | "analytics-platform";

export const claims: readonly Claim[] = [
  {
    id: "openquake-merged",
    text: "Got a change merged into OpenQuake, the open-source earthquake risk engine, so damage models built on Japan's seismic intensity scale can run on imported ground motion.",
    short: "Got a fix merged into OpenQuake",
    sources: ["oq-pr", "oq-commit", "oq-followup"],
    limit: "It covers one calculation type, scenario damage with imported ground motion. Other modes still refuse the scale on purpose.",
    skills: ["Python", "Open source", "Testing", "OpenQuake"],
    work: "openquake",
  },
  {
    id: "guard-zero-unsafe",
    text: "Owned the recovery Guard in Sentinel, which let through 0 of 27 unsafe repair proposals. With basic state and policy checks alone, 21 of the 27 got through.",
    short: "Cut unsafe approvals from 21 to 0",
    sources: ["guard-results", "guard-cases", "guard-commit"],
    limit: "The 27 unsafe and 6 safe cases are synthetic and written by hand. They are not live incidents.",
    skills: ["Python", "Kubernetes", "Evaluation", "Testing", "AI agents", "Policy engine"],
    work: "sentinel",
  },
  {
    id: "rca-39-of-50",
    text: "Sentinel's root-cause agent, built by the team, named the right service first in 39 of 50 benchmark fault cases.",
    short: "Agent found the fault in 39 of 50 cases",
    sources: ["rca-report", "sentinel-repo"],
    limit: "The team records this as an exploratory run with no baseline (95% interval 0.65 to 0.87), not a final accuracy result.",
    skills: ["LLM evaluation", "AI agents", "Kubernetes", "Ollama"],
    work: "sentinel",
  },
  {
    id: "sentinel-dashboard",
    text: "Built Sentinel's analytics dashboard, a read-only React view of incidents, decisions and recoveries, and its approval service.",
    short: "Built the incident dashboard",
    sources: ["dashboard-pr", "approval-commit", "sentinel-repo"],
    skills: ["React", "TypeScript", "Data visualisation", "Observability"],
    work: "sentinel",
  },
  {
    id: "dell-award",
    text: "Placed 2nd at the Dell Innovate Award 2026 with Sentinel.",
    short: "2nd place, Dell Innovate Award 2026",
    sources: ["no-public"],
    skills: ["Teamwork"],
    work: "sentinel",
  },
  {
    id: "internsearch-volume",
    text: "Built InternSearch, a pipeline that has collected 3,986 different internship listings from 554 companies.",
    short: "Collected 3,986 listings",
    sources: ["intern-history", "intern-live", "intern-sources"],
    limit: "About half arrived in the first week, when the pipeline loaded what was already open. The same job posted on two sites counts twice.",
    skills: ["Python", "ETL", "Data pipelines", "SQLite", "REST APIs", "Web scraping"],
    work: "internsearch",
  },
  {
    id: "internsearch-uptime",
    text: "It published fresh data on every one of the 185 days to 29 December 2026, on an hourly schedule.",
    short: "Fresh data 185 days running",
    sources: ["intern-history", "intern-workflow"],
    limit: "Every day is covered, not every hour. GitHub sometimes delays or skips scheduled runs.",
    skills: ["GitHub Actions", "CI/CD", "Automation", "Reliability"],
    work: "internsearch",
  },
  {
    id: "internsearch-tests",
    text: "145 automated tests cover its scoring, deduplication, messages and API.",
    short: "Covered InternSearch with 145 tests",
    sources: ["intern-tests"],
    skills: ["pytest", "Testing", "FastAPI", "Python"],
    work: "internsearch",
  },
  {
    id: "internsearch-ai",
    text: "Wrote its AI service, which tailors applications and runs mock interviews through the Claude API, with every response checked against a schema.",
    short: "Built a schema-checked AI service",
    sources: ["intern-repo", "intern-tests"],
    limit: "The hosted version of this service is switched off to save cost. The code and tests are public.",
    skills: ["FastAPI", "Claude API", "Structured outputs", "Pydantic", "Python"],
    work: "internsearch",
  },
  {
    id: "robot-motion",
    text: "Owned the motion control for a line-following robot: motor drive, PID wheel-speed control and encoder feedback on a real-time kernel.",
    short: "Owned a robot's motion control",
    sources: ["robot-motion", "robot-commit", "robot-tests", "robot-video"],
    skills: ["C", "Embedded systems", "RTOS", "PID control", "Testing"],
    work: "robot",
  },
  {
    id: "rag-gate",
    text: "Built an agentic retrieval system at the SIT-NVIDIA AI Centre that checks whether it has enough evidence before it writes a report.",
    short: "Made a RAG system check its evidence",
    sources: ["rag-case"],
    limit: "The work was for a client. The case study describes the method and leaves out the data, the client and the results.",
    skills: ["RAG", "LlamaIndex", "LanceDB", "GPT-4o", "Python", "Gradio", "AI agents", "Vector search"],
    work: "agentic-rag",
  },
  {
    id: "azendian-models",
    text: "Designed data models and wrote SQL ETL at Azendian Solutions for an education analytics platform.",
    short: "Designed data models and SQL ETL",
    sources: ["azendian-case"],
    limit: "Client schemas and data are left out. Another team built the production dashboards.",
    skills: ["SQL", "ETL", "Data modelling", "erwin", "Data quality", "Requirements", "Business intelligence"],
    work: "analytics-platform",
  },
  {
    id: "llama-open",
    text: "Opened a pull request to LlamaIndex that fixes how its LanceDB store filters metadata.",
    short: "Proposed a fix to LlamaIndex",
    sources: ["llama-pr"],
    limit: "Open and waiting for review. It has not been merged.",
    skills: ["Python", "Open source", "LlamaIndex", "LanceDB"],
  },
  {
    id: "teaching",
    text: "Taught Python and computational thinking at Lyza Education.",
    short: "Taught Python",
    sources: ["no-public"],
    skills: ["Teaching", "Communication", "Python"],
  },
];

export const claimById = Object.fromEntries(claims.map((c) => [c.id, c])) as Record<string, Claim>;

/** Order matters: these are the lines drawn in the hero map. */
export const heroClaimIds = ["openquake-merged", "guard-zero-unsafe", "internsearch-uptime", "robot-motion", "rag-gate"] as const;
