import type { SourceId } from "./sources";

export type Claim = {
  id: string;
  /** Full sentence, first person implied. */
  text: string;
  /** The short form: the line people scan. */
  short: string;
  sources: readonly SourceId[];
  skills: readonly string[];
  work?: WorkSlug;
};

export type WorkSlug = "sentinel" | "aagis" | "internsearch" | "agentic-rag" | "openquake" | "oraphim" | "robot" | "analytics-platform";

export const claims: readonly Claim[] = [
  {
    id: "openquake-merged",
    text: "Got a change merged into OpenQuake, the open-source earthquake risk engine, so scenario damage models built on Japan's seismic intensity scale can run on imported ground motion.",
    short: "Got a fix merged into OpenQuake",
    sources: ["oq-pr", "oq-commit", "oq-followup"],
    skills: ["Python", "Open source", "Testing", "OpenQuake"],
    work: "openquake",
  },
  {
    id: "guard-replay",
    text: "Owned the recovery Guard, which checks each proposed fix against live cluster state, security and resource limits. Across 74 replayed cases and five planners, three of them AI, basic checks stopped none of the unsafe fixes and the Guard stopped them all, without refusing a safe one.",
    short: "Blocked every unsafe fix across 74 replayed cases",
    sources: ["guard-replay", "guard-readme", "guard-commit"],
    skills: ["Python", "Kubernetes", "Evaluation", "Testing", "AI agents", "Guardrails", "Policy engine"],
    work: "sentinel",
  },
  {
    id: "rca-39-of-50",
    text: "Co-built an LLM root-cause agent that found the faulty service in 39 of 50 RCAEval benchmark cases, in an exploratory run. That is 78%, where chance scores 24%.",
    short: "Found the fault in 39 of 50 cases",
    sources: ["rca-report", "sentinel-repo"],
    skills: ["LLM evaluation", "AI agents", "Kubernetes", "Ollama"],
    work: "sentinel",
  },
  {
    id: "sentinel-dashboard",
    text: "Developed the approval service, which asks a person before a risky fix runs, and the React observability dashboard.",
    short: "Built the approval service and dashboard",
    sources: ["dashboard-pr", "approval-commit", "sentinel-repo"],
    skills: ["React", "TypeScript", "Data visualisation", "Observability"],
    work: "sentinel",
  },
  {
    id: "dell-award",
    text: "Shortlisted as a finalist to present Sentinel at Dell, and placed 2nd.",
    short: "2nd place, Dell Innovate Award 2026",
    sources: ["no-public"],
    skills: ["Teamwork"],
    work: "sentinel",
  },
  {
    id: "aagis-agent",
    text: "Co-designing an AI agent for Nippon Koei that turns earthquake questions into approved OpenQuake runs.",
    short: "Co-designing the AI agent",
    sources: ["no-public"],
    skills: ["AI agents", "LangGraph", "OpenQuake", "Python"],
    work: "aagis",
  },
  {
    id: "aagis-aws",
    text: "Led the design of the team's AWS deployment: Claude Haiku on Bedrock, Fargate containers, RDS and S3.",
    short: "Led the AWS design",
    sources: ["no-public"],
    skills: ["AWS", "Docker", "Claude API", "Cloud architecture"],
    work: "aagis",
  },
  {
    id: "aagis-buildings",
    text: "Modelled shaking for all 64,909 Koto buildings with Japanese soil data, then estimated damage to 20,648 timber buildings with published fragility curves, matching hand calculations.",
    short: "Modelled shaking for 64,909 buildings",
    sources: ["no-public"],
    skills: ["OpenQuake", "Python", "Geospatial", "Modelling"],
    work: "aagis",
  },
  {
    id: "aagis-audit",
    text: "Audited the team's accuracy benchmark against seismograph records, fixing a wrong model choice and removing unsourced data. Predictions then fell within 1.5x in 7 of 10 cases, missing only the 2011 Tohoku earthquake.",
    short: "Audited the accuracy benchmark",
    sources: ["no-public"],
    skills: ["Evaluation", "Data quality", "Python"],
    work: "aagis",
  },
  {
    id: "internsearch-schedule",
    text: "Found that only 85 of 720 hourly slots had run, although 98.9% of runs succeeded, because GitHub's scheduler skipped most of them. Built a self-restarting hourly timer to take over.",
    short: "Found 635 missing hourly runs",
    sources: ["intern-baseline", "intern-timer"],
    skills: ["Reliability", "GitHub Actions", "CI/CD", "Automation", "Root-cause analysis"],
    work: "internsearch",
  },
  {
    id: "internsearch-slo",
    text: "Defined 3 service level objectives (SLOs) with error budgets for the live board: 98% run success, 90% schedule coverage and 95% data freshness over 30 days.",
    short: "Set three reliability targets",
    sources: ["intern-slo"],
    skills: ["SLOs", "Error budgets", "Reliability", "Observability"],
    work: "internsearch",
  },
  {
    id: "internsearch-monitoring",
    text: "Built the monitoring stack in Docker Compose: a custom Python exporter, Prometheus, Grafana and Alertmanager.",
    short: "Monitored it with Prometheus and Grafana",
    sources: ["intern-monitoring"],
    skills: ["Prometheus", "Grafana", "Alertmanager", "Docker", "Python", "Observability"],
    work: "internsearch",
  },
  {
    id: "internsearch-alerts",
    text: "Tuned burn-rate alerts sent to Telegram. In a replay of past data, new urgent alerts fell from 6.2 to 0.1 a day.",
    short: "Cut urgent alerts from 6.2 to 0.1 a day",
    sources: ["intern-alerts", "intern-rules"],
    skills: ["Alerting", "Prometheus", "Alertmanager", "Observability"],
    work: "internsearch",
  },
  {
    id: "internsearch-volume",
    text: "Ingests listings from more than 10 REST API and HTML sources, with retries. It has collected 3,600+ different listings from 535 companies.",
    short: "Collected 3,600+ listings",
    sources: ["intern-history", "intern-live", "intern-sources"],
    skills: ["Python", "ETL", "Data pipelines", "SQLite", "REST APIs", "Web scraping"],
    work: "internsearch",
  },
  {
    id: "internsearch-agent",
    text: "A Playwright browser agent that pre-fills job application forms, and calls Claude only for the free-text answers.",
    short: "Built a form-filling browser agent",
    sources: ["intern-agent"],
    skills: ["Playwright", "AI agents", "Claude API", "Python"],
    work: "internsearch",
  },
  {
    id: "internsearch-ai",
    text: "A FastAPI service on the Claude API that tailors application packs and runs mock interviews, with login, rate limiting and error monitoring.",
    short: "Shipped an AI application service",
    sources: ["intern-repo", "intern-tests"],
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
    text: "Built an agentic retrieval-augmented generation (RAG) assistant at the SIT-NVIDIA AI Centre that drafts evidence-backed investigation reports, with an evidence check that rewrites weak queries or limits the answer.",
    short: "Built a RAG assistant that checks its evidence",
    sources: ["rag-case"],
    skills: ["RAG", "GraphRAG", "BM25", "LlamaIndex", "LanceDB", "GPT-4o", "Python", "Gradio", "AI agents", "Vector search"],
    work: "agentic-rag",
  },
  {
    id: "azendian-models",
    text: "Designed erwin data models of machine learning outputs and drift for all five Singapore polytechnics, and built the SQL ETL pipelines behind their business intelligence datasets.",
    short: "Designed data models and SQL ETL",
    sources: ["azendian-case"],
    skills: ["SQL", "ETL", "Data modelling", "erwin", "Data quality", "Requirements", "Business intelligence"],
    work: "analytics-platform",
  },
  {
    id: "oraphim-dashboard",
    text: "A SvelteKit and FastAPI dashboard over PostgreSQL and PostGIS. It shows risk, protected areas, vessel activity and alerts, filtered by date, risk level and signal status.",
    short: "Built the analytics dashboard",
    sources: ["no-public"],
    skills: ["SvelteKit", "FastAPI", "PostgreSQL", "PostGIS", "Data visualisation", "TypeScript"],
    work: "oraphim",
  },
  {
    id: "oraphim-functions",
    text: "The dashboard's logic lives in PostgreSQL functions instead of Python, with materialised views so charts and filters load faster.",
    short: "Moved its logic into 52 database functions",
    sources: ["no-public"],
    skills: ["SQL", "PostgreSQL", "Data modelling", "Python"],
    work: "oraphim",
  },
  {
    id: "oraphim-score",
    text: "Compared the team's risk score with a list of vessels known for illegal fishing, showing precision and recall at each threshold.",
    short: "Tested the risk score on a real watchlist",
    sources: ["no-public"],
    skills: ["Evaluation", "Python", "SQL"],
    work: "oraphim",
  },
  {
    id: "oraphim-watchlist",
    text: "Added a page to view, add, edit and remove vessels listed for illegal fishing, and helped a teammate build the project's ETL pipelines.",
    short: "Added the illegal-fishing watchlist",
    sources: ["no-public"],
    skills: ["SvelteKit", "FastAPI", "ETL"],
    work: "oraphim",
  },
  {
    id: "llama-open",
    text: "Opened a pull request to LlamaIndex that fixes how its LanceDB store filters metadata. It is waiting for review.",
    short: "Proposed a fix to LlamaIndex",
    sources: ["llama-pr"],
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
