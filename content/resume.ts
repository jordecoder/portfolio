/** A reader's angle on the same facts. Changes order and emphasis, never the facts. */
export type Lens = "data" | "ai" | "software";
export const lenses: { id: Lens; label: string }[] = [
  { id: "data", label: "Data engineering" },
  { id: "ai", label: "AI engineering" },
  { id: "software", label: "Software" },
];

export type Bullet = { text: string; lens: readonly Lens[]; claim?: string };
export type Role = { id: string; title: string; org: string; start: string; end: string; bullets: readonly Bullet[] };
export type Project = { id: string; title: string; stack: string; start: string; end: string; href?: string; bullets: readonly Bullet[] };

export const education = [
  {
    school: "Singapore Institute of Technology and University of Glasgow",
    award: "Bachelor of Science (Honours) in Computing Science",
    dates: "Expected Apr 2028",
  },
  { school: "Temasek Polytechnic", award: "Diploma in Big Data & Analytics", dates: "Apr 2020 to Apr 2023" },
] as const;

export const roles: readonly Role[] = [
  {
    id: "nvidia", title: "AI Engineer Intern", org: "SIT-NVIDIA AI Centre", start: "2026-02", end: "2026-04",
    bullets: [
      { text: "Built an agentic retrieval-augmented generation (RAG) assistant with LlamaIndex and GPT-4o that retrieves evidence and drafts investigation reports.", lens: ["ai", "software", "data"], claim: "rag-gate" },
      { text: "Added query rewriting and weak-match filtering around LanceDB vector search.", lens: ["ai", "data"], claim: "rag-gate" },
      { text: "Designed an evidence check that refines weak queries or limits the answer.", lens: ["ai", "software"], claim: "rag-gate" },
      { text: "Combined vector and BM25 search, and added GraphRAG for multi-document questions.", lens: ["ai", "data"] },
    ],
  },
  {
    id: "lyza", title: "Coding Instructor", org: "Lyza Education", start: "2025-12", end: "2026-07",
    bullets: [{ text: "Taught Python and computational thinking through algorithm and problem-solving exercises.", lens: ["software", "ai", "data"], claim: "teaching" }],
  },
  {
    id: "azendian", title: "Data Engineering Intern", org: "Azendian Solutions", start: "2022-07", end: "2023-01",
    bullets: [
      { text: "Designed physical data models in erwin for machine learning outputs and model drift monitoring on an education analytics platform.", lens: ["data", "ai", "software"], claim: "azendian-models" },
      { text: "Wrote source-to-target mappings and SQL ETL pipelines for its business intelligence datasets.", lens: ["data", "software"], claim: "azendian-models" },
    ],
  },
];

export const projects: readonly Project[] = [
  {
    id: "aagis", title: "AAGIS", stack: "Python, OpenQuake, LangGraph, AWS, Docker", start: "2026-10", end: "present",
    bullets: [
      { text: "Co-designing an AI agent for a client that turns earthquake questions into approved OpenQuake runs.", lens: ["ai", "data", "software"] },
      { text: "Led the design of the team's AWS deployment: Claude Haiku on Bedrock, Fargate containers, RDS and S3.", lens: ["software", "ai", "data"] },
      { text: "Modelled shaking for all 64,909 Koto buildings with Japanese soil data, then estimated damage to 20,648 timber buildings with published fragility curves, matching hand calculations.", lens: ["data", "ai", "software"] },
      { text: "Audited the team's accuracy benchmark against seismograph records, fixing a wrong model choice and removing unsourced data.", lens: ["data", "ai", "software"] },
    ],
  },
  {
    id: "sentinel", title: "Sentinel", stack: "Python, Ollama, Qwen3, Kubernetes, Docker, React", start: "2026-10", end: "2026-12", href: "/work/sentinel",
    bullets: [
      { text: "Co-built an LLM-agent self-recovery system for Kubernetes. Its root-cause agent ranked the correct service first in 39 of 50 RCAEval fault cases.", lens: ["ai", "software", "data"], claim: "rca-39-of-50" },
      { text: "Owned the recovery Guard, which checks each proposed rollback, restart or scale action against live cluster state, trusted baselines and resource limits before anything runs.", lens: ["software", "ai", "data"], claim: "guard-zero-unsafe" },
      { text: "Cut unsafe approvals from 21 to 0 across 27 synthetic cases, and rejected no safe case.", lens: ["ai", "software", "data"], claim: "guard-zero-unsafe" },
      { text: "Built the React analytics dashboard and the service that records a person's approval.", lens: ["software", "data"], claim: "sentinel-dashboard" },
      { text: "Placed 2nd at the Dell Innovate Award 2026 with the team.", lens: ["software", "ai", "data"], claim: "dell-award" },
    ],
  },
  {
    id: "internsearch", title: "InternSearch", stack: "Python, FastAPI, Claude API, Playwright, React, SQLite, GitHub Actions", start: "2026-06", end: "2026-12", href: "/work/internsearch",
    bullets: [
      { text: "Collected 3,986 deduplicated listings from 554 companies through connectors for REST API and HTML sources, with retries and rate limits.", lens: ["data", "software"], claim: "internsearch-volume" },
      { text: "Published fresh data on 185 consecutive days from an hourly GitHub Actions workflow.", lens: ["data", "software"], claim: "internsearch-uptime" },
      { text: "Covered scoring, deduplication and the API with 145 pytest tests.", lens: ["software", "data"], claim: "internsearch-tests" },
      { text: "Wrote a FastAPI service that tailors applications and runs mock interviews through the Claude API, with Pydantic-validated outputs.", lens: ["ai", "software"], claim: "internsearch-ai" },
    ],
  },
  {
    id: "openquake", title: "Open source: OpenQuake", stack: "Python, OpenQuake Engine, unittest", start: "2026-11", end: "2026-11", href: "/work/openquake",
    bullets: [{ text: "Got a change merged that lets damage models use Japan's seismic intensity scale with imported ground motion, with tests for CSV and HDF5 inputs.", lens: ["software", "data", "ai"], claim: "openquake-merged" }],
  },
  {
    id: "robot", title: "Line-following robot", stack: "C, Raspberry Pi Pico W, micro T-Kernel 3.0", start: "2026-10", end: "2026-11", href: "/work/robot",
    bullets: [{ text: "Owned motion control in a five-person team: motor drive, PID wheel-speed control and encoder feedback on a dual-core real-time kernel.", lens: ["software"], claim: "robot-motion" }],
  },
];

export const skills: { group: string; items: readonly string[]; lens: readonly Lens[] }[] = [
  { group: "Languages", items: ["Python", "SQL", "Java", "C", "Go"], lens: ["software", "data", "ai"] },
  { group: "AI and retrieval", items: ["RAG", "GraphRAG", "AI agents", "LangGraph", "LlamaIndex", "Claude API", "OpenAI API", "LanceDB", "BM25", "LLM evaluation"], lens: ["ai"] },
  { group: "Data", items: ["ETL", "Data modelling", "PostgreSQL", "PostGIS", "SQLite", "MySQL", "Oracle", "erwin", "pandas", "NumPy"], lens: ["data"] },
  { group: "Frameworks", items: ["FastAPI", "Pydantic", "React", "SvelteKit", "Playwright"], lens: ["software"] },
  { group: "Infrastructure", items: ["Docker", "Kubernetes", "GitHub Actions", "Linux", "AWS Lambda", "AWS Athena", "AWS RDS"], lens: ["software", "data"] },
];
