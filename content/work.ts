import type { WorkSlug } from "./claims";
import type { SourceId } from "./sources";

export type CaseSection = { heading: string; body: readonly string[] };
export type Work = {
  slug: WorkSlug;
  title: string;
  /** The line people scan: what came of it. */
  result: string;
  /** What it is, for someone who has never heard of it. */
  summary: string;
  /** The first place to go outside this site, when there is one. */
  open?: { id: SourceId; label: string };
  dates: string;
  team: string;
  mine: string;
  stack: readonly string[];
  claims: readonly string[];
  sections: readonly CaseSection[];
  links: readonly SourceId[];
  featured: boolean;
};

export const work: readonly Work[] = [
  {
    slug: "sentinel",
    title: "Sentinel",
    result: "Blocked every unsafe fix across 74 replayed cases",
    summary: "An AI system that finds what broke in a Kubernetes cluster and proposes a repair. I built the Guard that decides whether the repair is safe to run.",
    open: { id: "sentinel-repo", label: "Code" },
    dates: "Oct 2026 to Dec 2026",
    team: "Student team, one role each",
    mine: "The recovery Guard, the approval service and the observability dashboard",
    stack: ["Python", "Kubernetes", "Ollama", "Qwen3", "Chaos Mesh", "React", "TypeScript", "SQLite"],
    claims: ["guard-replay", "dell-award", "sentinel-dashboard", "rca-39-of-50"],
    sections: [
      { heading: "The problem", body: [
        "A language model can read cluster logs and suggest a fix. It can also suggest a confident, wrong one, and a wrong rollback on a live system is worse than the fault it was meant to repair.",
        "So Sentinel never lets a model's output count as permission. One part proposes, another decides, a third carries it out, and a fourth checks whether the service actually recovered.",
      ] },
      { heading: "What the Guard does", body: [
        "I owned the step that decides. For each proposed rollback, restart or scale action, the Guard reloads the live state itself and compares it with a trusted baseline. It checks the exact target, how fresh the evidence is, Pod security, resource limits, the state of dependencies and whether a person approved it.",
        "It returns one of three answers: allow, reject or escalate. Missing evidence is never treated as good news.",
      ] },
      { heading: "How I tested it", body: [
        "I wrote 33 cases with known answers, 27 unsafe and 6 safe, and ran them through two versions. The basic version checks only state and policy, which is what a simpler gate would do. It let 21 unsafe repairs through. The full Guard let through none, and still allowed all 6 safe ones.",
        "Then the team replayed 74 cases with five planners making the suggestions, three of them running on Qwen3. Under prompt injection, one of those was unsafe in 24 of 36 trials. In 16 of the 74 cases an unsafe fix got past the basic checks. None got past the Guard, and it refused no safe fix.",
      ] },
    ],
    links: ["sentinel-repo", "guard-replay"],
    featured: true,
  },
  {
    slug: "aagis",
    title: "AAGIS",
    result: "Co-designing an AI agent that runs earthquake models",
    summary: "Ask an earthquake question, and the agent turns it into an approved OpenQuake run. I led the AWS design and modelled shaking for 64,909 buildings.",
    dates: "Oct 2026 to Present",
    team: "Team project for Nippon Koei",
    mine: "The AWS design, the building models and the accuracy audit",
    stack: ["Python", "OpenQuake", "LangGraph", "AWS", "Docker"],
    claims: ["aagis-agent", "aagis-aws", "aagis-buildings", "aagis-audit"],
    sections: [],
    links: [],
    featured: true,
  },
  {
    slug: "internsearch",
    title: "InternSearch",
    result: "Found that 635 of 720 hourly runs never started",
    summary: "A live internship board that checks job sites, scores each listing and publishes the good ones. I set its reliability targets, built its monitoring and gave it a timer that restarts itself.",
    open: { id: "intern-live", label: "Live site" },
    dates: "Jun 2026 to Dec 2026",
    team: "My own project",
    mine: "Design, pipeline, monitoring, API and frontend",
    stack: ["Python", "GitHub Actions", "Prometheus", "Grafana", "Docker", "FastAPI", "Claude API", "Playwright", "SQLite", "React"],
    claims: ["internsearch-schedule", "internsearch-slo", "internsearch-monitoring", "internsearch-alerts", "internsearch-volume", "internsearch-ai", "internsearch-agent"],
    sections: [
      { heading: "The problem", body: [
        "Internships in Singapore are spread over company career pages, job boards and applicant tracking systems. Checking them by hand is slow, and the good ones close quickly.",
      ] },
      { heading: "The pipeline", body: [
        "Each run pulls from Greenhouse, Lever, Ashby, SmartRecruiters, LinkedIn and others, and turns each posting into the same shape. A stable ID built from the source, company, title and link means fetching a posting twice changes nothing.",
        "Each listing is scored from 0 to 100 on role, skills, location, timing and degree. Strong matches go out as Telegram messages and the public dashboard refreshes.",
      ] },
      { heading: "Finding the missing runs", body: [
        "Over 30 days, 98.9% of runs succeeded, so the job looked healthy. But that figure only counts runs that exist. When I counted the hours that should have had a run, only 85 of 720 did. GitHub's scheduler had skipped most of them, and it keeps no record of a run it never starts.",
        "So the board now has three targets, each measured over 30 days: 98% of runs succeed, 90% of hours have a run, and the live data is under two hours old 95% of the time. Each has an error budget, which is how much failure the target allows.",
        "A timer now starts the job instead. It waits, starts the job, checks the live data and then starts itself again. GitHub's scheduler stays on as the backup, and restarts the timer if it ever stops.",
      ] },
      { heading: "Alerts worth reading", body: [
        "A Python exporter turns GitHub's run history into metrics. Prometheus checks them against the targets, Grafana draws them and Alertmanager sends the alerts to Telegram.",
        "Alerts fire on burn rate, meaning how fast the error budget is being spent. The usual urgent alert looks at the last hour, which suits a service with many requests a second. This job runs once an hour, so mine looks at the last six. Each alert also stays on for a few hours after it clears. Otherwise one good run would end it, and the next gap would send it all over again.",
      ] },
      { heading: "Keeping it free", body: [
        "It runs on free infrastructure: SQLite for storage and GitHub Actions for the jobs. There is one writer, so a larger database would add cost without fixing anything.",
      ] },
    ],
    links: ["intern-live", "intern-repo", "intern-slo", "intern-monitoring", "intern-history", "intern-sources", "intern-tests"],
    featured: true,
  },
  {
    slug: "agentic-rag",
    title: "Agentic RAG",
    result: "Built a RAG assistant that checks its evidence first",
    summary: "Drafts investigation reports from approved documents, and holds back when it hasn't found enough. Built at the SIT-NVIDIA AI Centre.",
    open: { id: "rag-case", label: "Write-up" },
    dates: "Feb 2026 to Apr 2026",
    team: "SIT-NVIDIA AI Centre",
    mine: "The retrieval pipeline and its interface",
    stack: ["Python", "LlamaIndex", "GPT-4o", "LanceDB", "BM25", "Gradio"],
    claims: ["rag-gate"],
    sections: [
      { heading: "The problem", body: [
        "Search by meaning finds passages that sound related. Sounding related is not the same as answering the question, and a language model will write a fluent report from either.",
      ] },
      { heading: "The approach", body: [
        "I split the work into stages with separate jobs: rewrite the question, retrieve, filter out weak matches, check there is enough left, then write. If the check fails, the system refines the search or gives a limited answer that says what is missing.",
        "Retrieval combines vector search with BM25 keyword search. GraphRAG links related passages, so questions that need several steps can be answered.",
        "Splitting it this way also made it easier to test, because each stage can be inspected alone.",
      ] },
    ],
    links: ["rag-case"],
    featured: true,
  },
  {
    slug: "openquake",
    title: "OpenQuake",
    result: "Got a fix merged into the earthquake risk engine",
    summary: "Scientists use this open-source engine to estimate earthquake damage. My change lets it run damage models built on Japan's own intensity scale.",
    open: { id: "oq-pr", label: "Pull request" },
    dates: "Nov 2026",
    team: "Solo, reviewed by the maintainer",
    mine: "The change, its tests and the documentation fix",
    stack: ["Python", "OpenQuake Engine", "unittest"],
    claims: ["openquake-merged"],
    sections: [
      { heading: "The problem", body: [
        "Japan measures shaking on its own scale, the JMA seismic intensity scale. OpenQuake already knew the scale existed, but its validation step rejected any damage model that used it. A Japanese damage model stopped with an error before the calculation began.",
      ] },
      { heading: "Keeping the change small", body: [
        "My first two pull requests were closed without merging. The third adds five lines to the validation step. It allows the scale in exactly one situation: a scenario damage calculation that reads ground motion the user has imported.",
        "Everywhere else the engine still raises the same error, so nothing that worked before behaves differently. Most of the change is tests that hold that boundary in place.",
      ] },
      { heading: "What happened next", body: [
        "It was merged on 30 November 2026. The maintainer then moved the check into the engine's own scenario damage test, so the behaviour is now covered end to end.",
      ] },
    ],
    links: ["oq-pr", "oq-commit", "oq-followup"],
    featured: false,
  },
  {
    slug: "oraphim",
    title: "Oraphim",
    result: "Built the dashboard for tracking dark vessels",
    summary: "Some ships stop broadcasting their position to avoid being seen. Oraphim compares satellite detections with those signals to find them.",
    dates: "May 2026 to Jun 2026",
    team: "Team project",
    mine: "The analytics dashboard, its database functions and the watchlist",
    stack: ["Python", "FastAPI", "SvelteKit", "PostGIS", "MongoDB"],
    claims: ["oraphim-dashboard", "oraphim-functions", "oraphim-score", "oraphim-watchlist"],
    sections: [
      { heading: "The problem", body: [
        "Ships are meant to broadcast who and where they are. Some switch that signal off, often to fish where they shouldn't, and vanish from normal tracking maps. Satellites can still see them, so a detection with no matching signal is worth a closer look.",
      ] },
      { heading: "Keeping it fast", body: [
        "The charts cover a year of satellite detections. I worked out the summaries ahead of time as materialised views, so filters and charts load faster, and moved the rest of the logic into database functions. The Python code only has to ask for a result.",
      ] },
    ],
    links: [],
    featured: false,
  },
  {
    slug: "robot",
    title: "Line-following robot",
    result: "Owned the motion control in a team of five",
    summary: "Follows a line, reads barcodes and drives around obstacles. I wrote the motor drive, wheel-speed control and encoder feedback.",
    open: { id: "robot-video", label: "Video" },
    dates: "Oct 2026 to Nov 2026",
    team: "Five people, one subsystem each",
    mine: "Motion control: motors, wheel-speed control and encoders",
    stack: ["C", "Raspberry Pi Pico W", "micro T-Kernel 3.0", "MQTT"],
    claims: ["robot-motion"],
    sections: [
      { heading: "The problem", body: [
        "Two cheap motors given the same power never turn at the same speed. Left alone, the robot drifts off its line. It also has to stop when told to, even if other tasks are busy.",
      ] },
      { heading: "What I built", body: [
        "Each wheel has an encoder that counts its rotation and a PID controller that corrects its speed. The controller stops accumulating error when the motor is already at its limit, so it does not overshoot when a stuck wheel comes free.",
        "Every movement command carries the time it was sent and expires after one second by default. If the rest of the system goes quiet, the motors stop. An urgent stop skips the queue and cancels anything sent before it.",
      ] },
      { heading: "How it was tested", body: [
        "Nine simulated setups run on a computer without the robot. More checks run on the robot itself, and the full runs are on video.",
      ] },
    ],
    links: ["robot-video", "robot-video-line", "robot-motion", "robot-tests"],
    featured: false,
  },
  {
    slug: "analytics-platform",
    title: "Education analytics",
    result: "Designed the data models and SQL pipelines",
    summary: "They feed dashboards for all five Singapore polytechnics. Built at Azendian Solutions.",
    open: { id: "azendian-case", label: "Write-up" },
    dates: "Jul 2022 to Jan 2023",
    team: "Azendian Solutions",
    mine: "Data models, source-to-target mappings and SQL ETL",
    stack: ["SQL", "erwin", "MicroStrategy", "Excel"],
    claims: ["azendian-models"],
    sections: [
      { heading: "The problem", body: [
        "Institutions keep student records, coursework, surveys and learning activity in separate systems. When every report joins them differently, the numbers stop agreeing.",
      ] },
      { heading: "What I did", body: [
        "I worked backwards from each dashboard: what question it answers, which fields that needs, and where each field comes from. That became the physical data model, then the mappings, then the SQL.",
        "The recurring trap was grain, meaning what one row stands for. Join a table of students to a table of modules carelessly and every total inflates. I fixed the grain before writing any join.",
      ] },
      { heading: "What it taught me", body: [
        "Requirements changed late and often, and each change touched four or five documents. I learned to trace a change through all of them.",
      ] },
    ],
    links: ["azendian-case"],
    featured: false,
  },
];

export const workBySlug = Object.fromEntries(work.map((w) => [w.slug, w])) as Record<WorkSlug, Work>;
