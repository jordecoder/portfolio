export type Bullet = { text: string; claim?: string };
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
      { text: "Built an agentic retrieval-augmented generation (RAG) assistant that drafts evidence-backed investigation reports, using LlamaIndex and the GPT-4o large language model.", claim: "rag-gate" },
      { text: "Improved retrieval with hybrid vector + BM25 search and query rewriting." },
      { text: "Added GraphRAG with a LlamaIndex graph index, linking related chunks to answer multi-hop questions." },
      { text: "Designed an evidence check that rewrites weak queries or limits the answer, avoiding unsupported claims.", claim: "rag-gate" },
    ],
  },
  {
    id: "lyza", title: "Coding Instructor (Freelance)", org: "Lyza Education", start: "2025-12", end: "2026-07",
    bullets: [{ text: "Taught Python and computational thinking through algorithm and problem-solving exercises.", claim: "teaching" }],
  },
  {
    id: "azendian", title: "Data Engineering Intern", org: "Azendian Solutions", start: "2022-07", end: "2023-01",
    bullets: [
      { text: "Designed erwin data models of machine learning outputs and drift for all five Singapore polytechnics.", claim: "azendian-models" },
      { text: "Authored source-to-target mappings and built SQL ETL pipelines producing business intelligence (BI) datasets.", claim: "azendian-models" },
    ],
  },
];

export const projects: readonly Project[] = [
  {
    id: "sentinel", title: "Sentinel", stack: "Python, Ollama, Qwen3, Kubernetes, Docker, React", start: "2026-10", end: "2026-12", href: "/work/sentinel",
    bullets: [
      { text: "Placed 2nd at the Dell Innovate Award 2026, shortlisted as a finalist to present Sentinel at Dell.", claim: "dell-award" },
      { text: "Owned the recovery Guard, checking each AI-proposed fix against live cluster state, security and resource limits.", claim: "guard-replay" },
      { text: "Blocked every unsafe fix in a 74-case replay of five planners (basic checks blocked none), including a Qwen3 planner that was unsafe in 24 of 36 prompt-injection trials, without refusing a safe fix.", claim: "guard-replay" },
      { text: "Developed the human-in-the-loop approval service and React analytics dashboard.", claim: "sentinel-dashboard" },
      { text: "Co-built an LLM root-cause agent that found the faulty service in 39 of 50 RCAEval cases (78%).", claim: "rca-39-of-50" },
    ],
  },
  {
    id: "aagis", title: "AAGIS", stack: "Python, OpenQuake, LangGraph, AWS, Docker", start: "2026-10", end: "present", href: "/work/aagis",
    bullets: [
      { text: "Co-designing an AI agent for client Nippon Koei that turns earthquake questions into approved OpenQuake runs.", claim: "aagis-agent" },
      { text: "Led the design of the team's AWS deployment: Claude Haiku on Bedrock, Fargate containers, RDS and S3.", claim: "aagis-aws" },
      { text: "Modelled shaking for all 64,909 Koto buildings with Japanese soil data, then estimated damage to 20,648 timber buildings with published fragility curves, matching hand calculations.", claim: "aagis-buildings" },
      { text: "Audited the team's accuracy benchmark against seismograph records, fixing a wrong model choice and removing unsourced data. Predictions then fell within 1.5x in 7 of 10 cases, missing only the 2011 Tohoku earthquake.", claim: "aagis-audit" },
    ],
  },
  {
    id: "internsearch", title: "InternSearch", stack: "Python, FastAPI, Claude API, Playwright, SQLite", start: "2026-06", end: "2026-12", href: "/work/internsearch",
    bullets: [
      { text: "Shipped a FastAPI service on the Claude API that tailors application packs and runs mock interviews.", claim: "internsearch-ai" },
      { text: "Built a Playwright browser agent that pre-fills job application forms, calling Claude only for free-text answers.", claim: "internsearch-agent" },
      { text: "Ingested 3,600+ deduplicated listings from 535 companies via 10+ REST API and HTML sources, with retries.", claim: "internsearch-volume" },
      { text: "Ran hourly GitHub Actions jobs gated by 145 pytest tests: 2,014 successful runs over 153 consecutive days.", claim: "internsearch-uptime" },
      { text: "Added JWT auth, rate limiting and error monitoring that captures every unhandled error with its stack trace.", claim: "internsearch-ai" },
    ],
  },
  {
    id: "oraphim", title: "Oraphim", stack: "Python, FastAPI, SvelteKit, PostgreSQL/PostGIS, MongoDB", start: "2026-05", end: "2026-06", href: "/work/oraphim",
    bullets: [
      { text: "Built the analytics dashboard for a team platform that finds dark vessels: ships that satellites can see but that aren't broadcasting their position.", claim: "oraphim-dashboard" },
      { text: "Moved the dashboard's logic into 52 PostgreSQL functions, with materialised views for faster charts and filters.", claim: "oraphim-functions" },
      { text: "Tested the risk score against an illegal-fishing watchlist, reporting precision and recall at each threshold.", claim: "oraphim-score" },
      { text: "Added a page to manage that watchlist, and helped a teammate build the ETL pipelines.", claim: "oraphim-watchlist" },
    ],
  },
  {
    id: "robot", title: "Line-following robot", stack: "C, Raspberry Pi Pico W, micro T-Kernel 3.0", start: "2026-10", end: "2026-11", href: "/work/robot",
    bullets: [{ text: "Owned motion control in a five-person team: motor drive, PID wheel-speed control and encoder feedback on a dual-core real-time kernel.", claim: "robot-motion" }],
  },
];

export const openSource: readonly Project[] = [
  {
    id: "openquake", title: "OpenQuake Engine", stack: "Python, OpenQuake Engine, unittest", start: "2026-11", end: "2026-11", href: "/work/openquake",
    bullets: [{ text: "Merged a fix so damage runs accept Japan's JMA intensity scale, with tests.", claim: "openquake-merged" }],
  },
];

export const skills: { group: string; items: readonly string[] }[] = [
  { group: "AI and ML", items: ["RAG", "GraphRAG", "AI agents", "Guardrails", "LangGraph", "LlamaIndex", "Claude API", "OpenAI API", "LLM evaluation"] },
  { group: "Languages", items: ["Python", "SQL", "Java", "C", "Go"] },
  { group: "Frameworks", items: ["FastAPI", "Pydantic", "React", "SvelteKit", "Playwright", "pandas", "NumPy", "scikit-learn", "TensorFlow"] },
  { group: "Retrieval and data", items: ["Vector databases (LanceDB)", "BM25", "PostgreSQL/PostGIS", "SQLite", "MySQL", "Oracle", "ETL", "erwin"] },
  { group: "Infrastructure", items: ["Docker", "Kubernetes", "GitHub Actions CI/CD", "AWS (Bedrock, Fargate, RDS, S3, Lambda, Athena)"] },
];
