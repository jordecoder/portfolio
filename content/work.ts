import type { WorkSlug } from "./claims";
import type { SourceId } from "./sources";

export type CaseSection = { heading: string; body: readonly string[] };
export type Work = {
  slug: WorkSlug;
  title: string;
  /** One sentence: what it is, for someone who has never heard of it. */
  summary: string;
  dates: string;
  team: string;
  mine: string;
  stack: readonly string[];
  claims: readonly string[];
  sections: readonly CaseSection[];
  /** Honest limits. Always shown. */
  limits: readonly string[];
  links: readonly SourceId[];
  featured: boolean;
};

export const work: readonly Work[] = [
  {
    slug: "sentinel",
    title: "Sentinel",
    summary: "Finds what broke in a Kubernetes cluster, proposes a repair, and refuses to run it until it passes every check.",
    dates: "October 2026 to now",
    team: "Student team, one role each",
    mine: "The recovery Guard, the approval service and the analytics dashboard",
    stack: ["Python", "Kubernetes", "Ollama", "Qwen3", "React", "TypeScript", "SQLite"],
    claims: ["guard-zero-unsafe", "rca-39-of-50", "sentinel-dashboard", "dell-award"],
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
        "Of the 27, it rejected 18 outright and escalated 9 to a person. Those are different outcomes, so they are counted separately.",
      ] },
    ],
    limits: [
      "The 33 cases are synthetic and hand-written. They show the rules work as designed, not how often real incidents would be caught.",
      "Everything ran on one Windows computer with a local cluster, not on a production system.",
      "Across all 45 recorded runs where a model did the planning, 26 ended in recovery. That count includes tests that were meant to fail.",
    ],
    links: ["sentinel-repo", "guard-results", "guard-readme", "rca-report"],
    featured: true,
  },
  {
    slug: "openquake",
    title: "OpenQuake contribution",
    summary: "A merged change to the open-source engine that scientists use to estimate earthquake damage.",
    dates: "November 2026",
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
    limits: ["It covers scenario damage with imported ground motion only. Hazard calculations and other risk modes still refuse the scale."],
    links: ["oq-pr", "oq-commit", "oq-followup"],
    featured: true,
  },
  {
    slug: "internsearch",
    title: "InternSearch",
    summary: "Collects tech internships from job boards and company career pages every hour, scores each one and publishes the good ones.",
    dates: "June 2026 to now",
    team: "My own project",
    mine: "Design, pipeline, API and frontend",
    stack: ["Python", "SQLite", "GitHub Actions", "FastAPI", "Claude API", "React", "TypeScript", "Playwright"],
    claims: ["internsearch-volume", "internsearch-uptime", "internsearch-tests", "internsearch-ai"],
    sections: [
      { heading: "The problem", body: [
        "Internships in Singapore are spread over company career pages, job boards and applicant tracking systems. Checking them by hand is slow, and the good ones close quickly.",
      ] },
      { heading: "How it works", body: [
        "Every hour the pipeline pulls from Greenhouse, Lever, Ashby, SmartRecruiters, LinkedIn and others, and turns each posting into the same shape. A stable ID built from the source, company, title and link means fetching a posting twice changes nothing.",
        "Each listing is scored from 0 to 100 on role, skills, location, timing and degree. Strong matches go out as Telegram messages and the public dashboard refreshes.",
      ] },
      { heading: "Choices that kept it running", body: [
        "It runs on free infrastructure: SQLite for storage and GitHub Actions as the scheduler. There is one writer, so a larger database would add cost without fixing anything.",
        "Because every refresh is a commit, the repository doubles as an audit log. The totals on this page are recounted from that log.",
      ] },
    ],
    limits: [
      "The same job posted on two sites counts as two listings.",
      "The AI service is no longer hosted, to save cost. The pipeline and public dashboard still run.",
    ],
    links: ["intern-live", "intern-repo", "intern-history", "intern-sources", "intern-tests"],
    featured: true,
  },
  {
    slug: "robot",
    title: "Line-following robot",
    summary: "A small robot that follows a line, reads barcodes and drives around obstacles, on a dual-core real-time kernel.",
    dates: "October to November 2026",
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
    limits: ["It is a course project built for a known track. The settings are tuned for one robot."],
    links: ["robot-video", "robot-video-line", "robot-motion", "robot-tests"],
    featured: true,
  },
  {
    slug: "agentic-rag",
    title: "Agentic RAG for investigations",
    summary: "Answers questions from a set of approved documents, and holds back when the evidence is thin.",
    dates: "February to April 2026",
    team: "SIT-NVIDIA AI Centre",
    mine: "The retrieval pipeline and its interface",
    stack: ["Python", "LlamaIndex", "GPT-4o", "LanceDB", "Gradio"],
    claims: ["rag-gate"],
    sections: [
      { heading: "The problem", body: [
        "Search by meaning finds passages that sound related. Sounding related is not the same as answering the question, and a language model will write a fluent report from either.",
      ] },
      { heading: "The approach", body: [
        "I split the work into stages with separate jobs: rewrite the question, retrieve, filter out weak matches, check there is enough left, then write. If the check fails, the system refines the search or gives a limited answer that says what is missing.",
        "Splitting it this way also made it easier to test, because each stage can be inspected alone.",
      ] },
    ],
    limits: ["This was client work. The write-up covers the method only and leaves out the client, the data and the results."],
    links: ["rag-case"],
    featured: false,
  },
  {
    slug: "analytics-platform",
    title: "Education analytics platform",
    summary: "The data models and SQL pipelines behind dashboards that help institutions follow students, modules and predictive models.",
    dates: "July 2022 to January 2023",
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
        "Requirements changed late and often, and each change touched four or five documents. I learned to trace a change through all of them. This site ties each claim to its source for the same reason.",
      ] },
    ],
    limits: ["Client schemas and data are left out. Another team built the production dashboards."],
    links: ["azendian-case"],
    featured: false,
  },
];

export const workBySlug = Object.fromEntries(work.map((w) => [w.slug, w])) as Record<WorkSlug, Work>;
