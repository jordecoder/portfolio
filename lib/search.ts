import { claims, type Claim } from "@/content/claims";
import { education, openSource, projects, skills as skillGroups } from "@/content/resume";
import { sourceById } from "@/content/sources";
import { work, workBySlug } from "@/content/work";

/*
 * Keyword matching over content/claims.ts. No model, no network, no randomness:
 * the same text always gives the same result.
 *
 * A term is something a reader can ask for ("Kubernetes", "Testing"). Each has
 * the words people write for it and, where it helps, the broader terms it
 * counts towards. pytest counts as testing; testing never counts as pytest.
 */

export type Match = { claim: Claim; score: number; terms: readonly string[] };

export type Answer = {
  question: string;
  /** Stop words out, synonyms in. */
  rewritten: readonly string[];
  /** Words the rewrite left out. */
  dropped: readonly string[];
  /** Words the rewrite read as something else, such as "k8s" as "Kubernetes". */
  swapped: readonly { from: string; to: string }[];
  /** Every claim that scored, best first. */
  retrieved: readonly Match[];
  /** Those at or above the threshold. */
  kept: readonly Match[];
  threshold: number;
  enough: boolean;
  /** Search terms that no kept claim covers. */
  missing: readonly string[];
  /** Missing terms that my résumé or a case study lists, with nothing to back them. */
  listed: readonly string[];
  reason?: "no-terms" | "no-match" | "too-weak";
};

/* ---------------------------------------------------------------- Terms */

type Term = {
  name: string;
  /** Lower case. A space also matches a hyphen, and a final "s" is optional. */
  forms?: readonly string[];
  /** Matched with capitals, for names that are also everyday words. */
  cased?: RegExp;
  /** Extra words accepted in a question, too loose for a job description. */
  ask?: readonly string[];
  broader?: readonly string[];
  /** Counts for half, and can't make a sentence a requirement by itself. */
  weak?: boolean;
  /** Counts in full, but can't make a sentence a requirement by itself. */
  condition?: boolean;
};

const known: readonly Term[] = [
  // Languages
  { name: "Python", forms: ["python", "python3"] },
  { name: "SQL", forms: ["sql"], broader: ["Databases"] },
  { name: "TypeScript", forms: ["typescript", "javascript"], cased: /(?<![\w.])(?:TS|JS)(?!\w)/g },
  { name: "C", cased: /(?<![\w&.+-])C(?![\w+#&'’-])/g, ask: ["c"] },
  { name: "Go", forms: ["golang"], cased: /(?<![\w-])Go(?=\s*(?:[,;/)?]|$|\.(?:\s|$)|(?:and|or|programming)\b))|(?<=\b(?:in|with|know|use|used|using|write)\s)Go(?!\w)/g },
  { name: "Java", forms: ["java"] },

  // AI and retrieval
  { name: "AI", forms: ["ai", "artificial intelligence"], weak: true },
  { name: "LLMs", forms: ["llm", "large language model", "language model", "generative ai", "gen ai", "genai", "foundation model"], broader: ["AI"] },
  { name: "AI agents", forms: ["ai agent", "llm agent", "agentic", "agentic ai", "multi agent", "autonomous agent", "agent framework", "agent workflow", "agentic workflow", "agentic system"], ask: ["agent"], broader: ["LLMs", "AI"] },
  { name: "RAG", forms: ["rag", "retrieval augmented generation", "retrieval augmented", "retrieval pipeline", "retrieval system"], ask: ["retrieval"], broader: ["LLMs", "AI"] },
  { name: "Vector search", forms: ["vector search", "vector database", "vector store", "vector db", "embedding", "semantic search", "similarity search"] },
  { name: "LanceDB", forms: ["lancedb"], broader: ["Vector search"] },
  { name: "LlamaIndex", forms: ["llamaindex", "llama index"], broader: ["RAG", "LLMs", "AI"] },
  { name: "Claude API", forms: ["claude api", "claude", "anthropic"], broader: ["LLMs", "AI"] },
  { name: "GPT-4o", forms: ["gpt 4o", "gpt 4", "gpt"], broader: ["LLMs", "AI"] },
  { name: "Ollama", forms: ["ollama"], broader: ["LLMs", "AI"] },
  { name: "LLM evaluation", forms: ["llm evaluation", "llm eval", "evaluate llm", "evaluating llm", "evaluation of llm", "agent evaluation"], broader: ["Evaluation", "LLMs", "AI"] },
  { name: "Evaluation", forms: ["evaluation", "eval", "benchmarking", "ablation"], ask: ["evaluate", "evaluated", "benchmark", "measure"] },
  { name: "Structured outputs", forms: ["structured output", "schema validation", "json schema"] },
  { name: "Pydantic", forms: ["pydantic"], broader: ["Structured outputs"] },
  { name: "Gradio", forms: ["gradio"] },
  { name: "Policy engine", forms: ["policy engine"], ask: ["policy", "guardrail", "safe", "unsafe", "safety", "dangerous"] },

  // Data
  { name: "Data engineering", forms: ["data engineering"] },
  { name: "ETL", forms: ["etl", "elt", "etl pipeline", "elt pipeline", "extract transform load"], broader: ["Data pipelines", "Data engineering"] },
  { name: "Data pipelines", forms: ["data pipeline", "data ingestion", "ingestion pipeline", "batch pipeline"], ask: ["pipeline"], broader: ["Data engineering"] },
  { name: "Data modelling", forms: ["data modelling", "data modeling", "data model", "schema design"], broader: ["Data engineering"] },
  { name: "erwin", forms: ["erwin"], broader: ["Data modelling"] },
  { name: "Data quality", forms: ["data quality", "data validation", "data integrity", "data accuracy"] },
  { name: "Requirements", forms: ["requirement gathering", "requirement analysis", "gather requirement", "gathering requirement", "business requirement", "translate requirement", "elicit requirement"] },
  { name: "Business intelligence", forms: ["business intelligence", "bi dashboard", "bi tool", "bi report"], cased: /(?<!\w)BI(?!\w)/g },
  { name: "Data visualisation", forms: ["data visualisation", "data visualization", "data viz", "dashboard", "visualisation", "visualization"] },
  { name: "Databases", forms: ["database", "relational database", "rdbms", "database design"] },
  { name: "SQLite", forms: ["sqlite"], broader: ["Databases"] },
  { name: "Web scraping", forms: ["web scraping", "scraping", "web crawler", "web crawling", "scraper"], ask: ["scrape", "crawl"] },

  // Software
  { name: "Testing", forms: ["testing", "unit test", "unit testing", "integration test", "integration testing", "automated test", "automated testing", "test automation", "test driven development", "tdd", "test coverage", "test suite", "write test", "writing test", "well tested"], ask: ["test", "tested"] },
  { name: "pytest", forms: ["pytest"], broader: ["Testing"] },
  { name: "Git", forms: ["git", "github", "version control", "source control"] },
  { name: "Pull requests", forms: ["pull request", "merge request", "code review", "peer review"], ask: ["reviewed", "merged", "merge"] },
  { name: "Open source", forms: ["open source"] },
  { name: "REST APIs", forms: ["rest api", "restful api", "restful", "rest service", "restful service", "web service", "api", "api development", "api design", "api integration"] },
  { name: "Backend", forms: ["backend", "back end", "server side", "backend service", "backend development", "full stack", "fullstack"] },
  { name: "Frontend", forms: ["frontend", "front end", "frontend development", "full stack", "fullstack"] },
  { name: "FastAPI", forms: ["fastapi", "fast api"], broader: ["REST APIs", "Backend"] },
  { name: "React", forms: ["react", "react.js", "reactjs"], broader: ["Frontend"] },

  // Infrastructure
  { name: "DevOps", forms: ["devops", "dev ops", "platform engineering"] },
  { name: "Kubernetes", forms: ["kubernetes", "k8s", "container orchestration"], ask: ["cluster"], broader: ["DevOps"] },
  { name: "CI/CD", forms: ["ci/cd", "ci cd", "cicd", "continuous integration", "continuous delivery", "continuous deployment", "ci/cd pipeline", "ci pipeline", "build pipeline", "deployment pipeline"], broader: ["DevOps"] },
  { name: "GitHub Actions", forms: ["github actions"], broader: ["CI/CD", "Automation", "DevOps"] },
  { name: "Automation", forms: ["automation", "automate", "automating", "workflow automation", "scheduled job", "job scheduling", "cron"], ask: ["automated", "automatic", "automatically", "schedule", "scheduled", "hourly", "every hour", "every day"] },
  { name: "Reliability", forms: ["reliability", "uptime", "site reliability", "site reliability engineering"], cased: /(?<!\w)SRE(?!\w)/g, ask: ["reliable", "reliably"] },
  { name: "Observability", forms: ["observability", "monitoring", "monitoring and alerting"], ask: ["monitor"] },

  // Hardware
  { name: "Embedded systems", forms: ["embedded system", "embedded software", "embedded", "firmware", "microcontroller"], ask: ["hardware"] },
  { name: "RTOS", forms: ["rtos", "real time operating system", "real time kernel"], broader: ["Embedded systems"] },
  { name: "PID control", forms: ["pid", "pid control", "pid controller", "motor control", "motion control", "control loop"] },
  { name: "Robotics", forms: ["robotics", "robot"] },
  { name: "OpenQuake", forms: ["openquake", "earthquake", "seismic"] },

  // People
  { name: "Teaching", forms: ["teaching", "teach", "tutoring"], ask: ["taught", "teacher", "tutor", "instructor"] },
  { name: "Teamwork", forms: ["teamwork", "team player", "work in a team", "collaborate", "collaborating", "collaboration", "collaborative", "cross functional", "work closely with"], weak: true },
  { name: "Communication", forms: ["communication", "communication skill", "communicate", "communicating", "communicator", "written and verbal", "presentation skill"], weak: true },
  { name: "Awards", forms: ["award", "prize", "hackathon"], ask: ["won", "win", "competition"] },

  // Listed on the résumé or in a case study only, unless a claim says otherwise
  { name: "PostgreSQL", forms: ["postgresql", "postgres"], broader: ["Databases"] },
  { name: "PostGIS", forms: ["postgis"], broader: ["PostgreSQL"] },
  { name: "MySQL", forms: ["mysql"], broader: ["Databases"] },
  { name: "Oracle", forms: ["oracle", "oracle database"], broader: ["Databases"] },
  { name: "Docker", forms: ["docker", "docker compose", "container", "containerisation", "containerization", "containerised", "containerized"] },
  { name: "Linux", forms: ["linux", "unix"] },
  { name: "Cloud", forms: ["cloud", "cloud platform", "cloud infrastructure", "cloud computing", "cloud service", "cloud environment", "cloud provider", "cloud native"] },
  { name: "AWS", forms: ["aws", "amazon web services"], broader: ["Cloud"] },
  { name: "AWS Lambda", forms: ["aws lambda", "lambda", "serverless"], broader: ["AWS", "Cloud"] },
  { name: "AWS Athena", forms: ["aws athena", "athena"], broader: ["AWS", "Cloud"] },
  { name: "AWS RDS", forms: ["aws rds", "rds"], broader: ["AWS", "Cloud"] },
  { name: "BM25", forms: ["bm25", "hybrid search", "keyword search"] },
  { name: "GraphRAG", forms: ["graphrag", "graph rag"] },
  { name: "OpenAI API", forms: ["openai api", "openai"] },
  { name: "SvelteKit", forms: ["sveltekit", "svelte"], broader: ["Frontend"] },
  { name: "Raspberry Pi Pico W", forms: ["raspberry pi", "raspberry pi pico"] },
  { name: "Excel", forms: ["microsoft excel", "ms excel"], cased: /(?<!\w)Excel(?=\s*(?:[,;/)]|$|\.(?:\s|$))|\s+(?:and|or|skills?|spreadsheets?)\b)/g, ask: ["excel", "spreadsheet"] },
  { name: "Degree", forms: ["bachelor", "bachelor's", "bachelor’s", "bachelor's degree", "bachelor’s degree", "bachelor degree", "bsc", "b.sc", "undergraduate degree", "undergraduate", "degree", "computer science", "computing science"], ask: ["study", "studying", "university", "graduate"] },

  // Asked for often, and named so that a gap can be named. A claim or résumé skill with the same name moves it up.
  ...(
    [
      ["Airflow", "apache airflow"], ["Kafka", "apache kafka"], ["dbt"], ["Snowflake"], ["BigQuery", "big query"], ["Redshift"], ["Databricks"],
      ["Hadoop"], ["Flink"], ["Dagster"], ["Delta Lake"], ["Iceberg"], ["Fivetran"],
      ["Data warehousing", "data warehouse", "dimensional modelling", "dimensional modeling", "star schema"], ["Data lakes", "data lake", "lakehouse"],
      ["Streaming data", "stream processing", "streaming pipeline", "real time data", "event streaming", "real time pipeline"],
      ["Data governance"], ["Tableau"], ["Power BI", "powerbi"], ["Looker"], ["SQL Server", "ms sql"], ["NoSQL"], ["MongoDB"], ["Redis"], ["Cassandra"],
      ["DynamoDB"], ["Elasticsearch", "opensearch"], ["Azure"], ["Google Cloud", "gcp", "google cloud platform"], ["Terraform", "infrastructure as code"], ["Ansible"],
      ["Helm"], ["Jenkins"], ["GitLab"], ["CircleCI"], ["Argo CD", "argocd"], ["Prometheus"], ["Grafana"], ["Datadog"], ["Splunk"], ["GraphQL"], ["gRPC"],
      ["Microservices", "microservice", "micro services"], ["RabbitMQ"], ["Message queues", "message queue", "event driven"],
      ["Machine learning", "ml", "machine learning model"], ["Deep learning", "neural network"], ["PyTorch"], ["TensorFlow"], ["scikit-learn", "sklearn"],
      ["NLP", "natural language processing"], ["Computer vision"], ["Fine-tuning", "fine tune", "finetuning"], ["MLOps", "llmops"], ["MLflow"], ["SageMaker"],
      ["Vertex AI"], ["Bedrock"], ["Hugging Face", "huggingface"], ["LangChain"], ["Prompt engineering", "prompt design"], ["GPU programming", "cuda"],
      ["C++"], ["C#"], [".NET"], ["Rust"], ["Scala"], ["Ruby"], ["PHP"], ["Kotlin"], ["MATLAB"], ["Shell scripting", "bash", "shell script"],
      ["Node.js", "nodejs"], ["Django"], ["Flask"], ["Spring Boot", "spring framework"], ["Angular"], ["Vue", "vue.js"], ["Next.js"], ["HTML"], ["CSS"],
      ["iOS"], ["Android"], ["React Native"], ["Flutter"], ["Figma"], ["Agile", "agile methodology", "agile environment"], ["Scrum"], ["Jira"],
      ["Security", "cyber security", "cybersecurity", "application security", "information security", "security best practice"],
      ["Distributed systems", "distributed system"], ["System design", "software architecture"],
      ["Data structures and algorithms", "data structure", "algorithm", "data structures and algorithm"], ["Statistics", "statistical analysis", "statistical"],
      ["A/B testing"], ["FreeRTOS"], ["CAN bus"], ["Pinecone"], ["Weaviate"], ["Milvus"], ["pgvector"], ["Mentoring", "mentor"],
      ["Stakeholder management", "stakeholder", "stakeholder engagement"], ["Project management"],
      ["Performance tuning", "query optimisation", "query optimization", "performance optimisation", "performance optimization"],
      ["Master's degree", "master's", "master’s", "master’s degree", "masters degree", "msc"], ["PhD", "ph.d", "doctorate"],
      ["Technical documentation"], ["On-call", "on call rotation", "incident response"], ["Production support"], ["Mandarin"], ["Driving licence", "driver's license"],
    ] as const
  ).map(([name, ...forms]): Term => ({ name, forms: [name.toLowerCase(), ...forms] })),
  // Conditions on a skill rather than skills. No claim here shows them, and that has to be said.
  { name: "In production", forms: ["in production", "production environment", "production system", "production workload", "to production", "production grade"], condition: true },
  { name: "At scale", forms: ["at scale", "large scale", "high throughput", "high traffic", "high volume", "low latency", "millions of users"], condition: true },
  { name: "Spark", forms: ["apache spark", "pyspark"], cased: /(?<!\w)Spark(?!\w)/g, ask: ["spark"] },
  { name: "Swift", cased: /(?<=[,/(]\s?|\b(?:in|with|and|or)\s)Swift(?!\w)/g },
  { name: "R", cased: /(?<![\w&'’.-])R(?![\w&'’.-])/g },
  { name: "Leadership", forms: ["leadership", "lead a team", "leading a team", "manage a team", "managing a team", "people management", "line management"], ask: ["led", "lead", "leader", "managed", "manage", "manager", "managing"] },
  { name: "Salary", ask: ["salary", "pay", "compensation"] },
  { name: "Availability", ask: ["available", "availability", "notice", "visa", "relocate", "hire", "hiring"] },
];

/** Any skill in content/ that the list above doesn't know gets a term of its own, so new content works unedited. */
const terms: readonly Term[] = (() => {
  const names = new Set(known.map((t) => t.name.toLowerCase()));
  const extra: Term[] = [];
  for (const name of [...claims.flatMap((c) => c.skills), ...skillGroups.flatMap((g) => g.items), ...work.flatMap((w) => w.stack)]) {
    if (names.has(name.toLowerCase())) continue;
    names.add(name.toLowerCase());
    extra.push({ name, forms: [name.toLowerCase()] });
  }
  return [...known, ...extra];
})();
const termByName = new Map(terms.map((t) => [t.name.toLowerCase(), t]));
const weightOf = (name: string) => (termByName.get(name.toLowerCase())?.weak ? 0.5 : 1);

/* ---------------------------------------------------------------- Finding terms in text */

type Hit = { start: number; end: number; names: readonly string[]; text: string };

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const flat = (s: string) => s.toLowerCase().replace(/[\s-]+/g, " ");

function buildFinder(withAsk: boolean) {
  const byForm = new Map<string, string[]>();
  for (const t of terms) {
    for (const f of [...(t.forms ?? []), ...(withAsk ? (t.ask ?? []) : [])]) {
      const names = byForm.get(flat(f)) ?? [];
      if (!names.includes(t.name)) names.push(t.name);
      byForm.set(flat(f), names);
    }
  }
  const body = [...byForm.keys()]
    .sort((a, b) => b.length - a.length)
    .map((f) => escape(f).replace(/ /g, "[\\s-]+") + (/[a-rt-z]$/.test(f) && f.length > 2 ? "s?" : ""))
    .join("|");
  const pattern = new RegExp(`(?<![A-Za-z0-9])(?:${body})(?![A-Za-z0-9+#])`, "gi");
  const nameOf = (text: string) => byForm.get(flat(text)) ?? byForm.get(flat(text).replace(/s$/, "")) ?? [];

  return (text: string): Hit[] => {
    const hits: Hit[] = [];
    for (const m of text.matchAll(pattern)) hits.push({ start: m.index, end: m.index + m[0].length, names: nameOf(m[0]), text: m[0] });
    for (const t of terms) {
      if (!t.cased) continue;
      for (const m of text.matchAll(t.cased)) {
        const [start, end] = [m.index, m.index + m[0].length];
        if (!hits.some((h) => start < h.end && end > h.start)) hits.push({ start, end, names: [t.name], text: m[0] });
      }
    }
    return hits.filter((h) => h.names.length > 0).sort((a, b) => a.start - b.start);
  };
}
const findTerms = buildFinder(false);
const findInQuestion = buildFinder(true);

const wordsIn = (s: string) => s.toLowerCase().match(/[a-z0-9]+(?:['’.-][a-z0-9]+)*/g) ?? [];

/** Just enough stemming to join "motors" to "motor" and "merged" to "merge". */
function stem(word: string): string {
  let w = word.replace(/['’]s$/, "");
  if (w.length > 4) w = w.replace(/ies$/, "y").replace(/([^s])s$/, "$1");
  if (w.length > 5) w = w.replace(/(?:ing|ed)$/, "").replace(/([b-df-hj-np-tv-z])\1$/, "$1");
  return w.replace(/e$/, "");
}

/* ---------------------------------------------------------------- What each claim covers */

type Entry = {
  claim: Claim;
  isPublic: boolean;
  /** Term name to strength: 1 as a skill, 0.9 to 0.95 through narrower skills, 0.8 in the wording. */
  terms: ReadonlyMap<string, number>;
  /** Plain words in the wording, project name and source titles. */
  stems: ReadonlySet<string>;
};

const index: readonly Entry[] = claims.map((claim) => {
  const strength = new Map<string, number>();
  const add = (name: string, value: number) => strength.set(name, Math.max(value, strength.get(name) ?? 0));
  const from = claim.sources.map((id) => sourceById[id]);
  for (const skill of claim.skills) {
    add(termByName.get(skill.toLowerCase())?.name ?? skill, 1);
    // Each further skill under the same broad term adds a little, which settles ties.
    for (const broad of termByName.get(skill.toLowerCase())?.broader ?? []) add(broad, Math.min(0.95, Math.max(0.89, strength.get(broad) ?? 0) + 0.01));
  }
  for (const hit of findTerms(`${claim.text} ${claim.short}`)) for (const name of hit.names) add(name, 0.8);
  // The sources themselves are commits and pull requests, so they are evidence of using them.
  if (from.some((s) => s.kind === "pull-request")) add("Pull requests", 0.9);
  if (from.some((s) => s.kind === "pull-request" || s.kind === "commit")) add("Git", 0.9);
  const project = claim.work ? workBySlug[claim.work].title : "";
  const words = [claim.text, claim.short, project, ...claim.skills, ...from.flatMap((s) => [s.title, s.kind])].join(" ");
  return { claim, isPublic: from.some((s) => s.url), terms: strength, stems: new Set(wordsIn(words).flatMap((w) => [w, ...w.split("-")]).map(stem)) };
});

/** Named on the résumé or in a case study's stack. Being listed is not evidence. */
const listedNames: ReadonlyMap<string, string> = (() => {
  const map = new Map<string, string>();
  for (const name of [...skillGroups.flatMap((g) => g.items), ...[...projects, ...openSource].flatMap((p) => p.stack.split(/,\s*/)), ...work.flatMap((w) => w.stack)]) {
    map.set(termByName.get(name.toLowerCase())?.name ?? name, name);
  }
  map.set("Degree", `${education[0].award}, ${education[0].dates.replace("Expected", "expected")}`);
  return map;
})();

/** How the résumé puts a term: itself, or the narrower things it lists ("AWS" gives AWS Lambda, AWS Athena and AWS RDS). */
function listedAs(name: string): string[] {
  const own = listedNames.get(name);
  if (own) return [own];
  return [...listedNames].filter(([n]) => termByName.get(n.toLowerCase())?.broader?.includes(name)).map(([, label]) => label);
}

/* ---------------------------------------------------------------- Ask the evidence */

const stopWords = new Set(
  (
    "a about actually all also am an and any anyone anything are as ask at be because been before best better but by can could did do does doing done ever every experience experienced explain " +
    "familiar favourite favorite find for from get give go goh good got great had has have he her him his how i if in into is it its jordan just kind know knowledge like lot made make many me more most much my need " +
    "of on one or other our out over please proof prove really same see seen she show skill skills so some someone something sort still such tell than that the their them then there these they thing things this those to too up us use used using " +
    "very want was way we well were what when where which while who whom why will with work worked working would write written wrote yes yet you your yours build building builds built create created develop developed developing"
  ).split(" "),
);
/** Words that turn up everywhere, so matching one says little. */
const commonWords = new Set("app application code coding data engineer engineering people problem product project projects program programming run running runs software system systems team tech technical technology tool tools user users".split(" "));

type Query = { label: string; weight: number; term?: string; stem?: string };

function rewrite(question: string) {
  const query: Query[] = [];
  const dropped: string[] = [];
  const swapped: { from: string; to: string }[] = [];
  const have = (label: string) => query.some((q) => q.label.toLowerCase() === label.toLowerCase());
  const plain = (text: string) => {
    for (const word of wordsIn(text)) {
      if (stopWords.has(word.replace(/['’](?:s|re|ve|d|ll|m)$/, "")) || (word.length < 2 && !/\d/.test(word))) {
        if (!dropped.includes(word)) dropped.push(word);
      } else if (!have(word)) query.push({ label: word, weight: commonWords.has(word) ? 0.25 : 0.5, stem: stem(word) });
    }
  };
  let at = 0;
  for (const hit of findInQuestion(question)) {
    plain(question.slice(at, hit.start));
    at = hit.end;
    const typed = hit.text.toLowerCase();
    for (const name of hit.names) {
      if (!have(name)) query.push({ label: name, weight: weightOf(name), term: name });
      if (stem(flat(typed)) !== stem(flat(name)) && !swapped.some((s) => s.from === typed && s.to === name)) swapped.push({ from: typed, to: name });
    }
  }
  plain(question.slice(at));
  return { query, dropped, swapped };
}

const round = (n: number) => Math.round(n * 100) / 100;

/** A claim's score is the share of the question it covers, from 0 to 1. */
function score(query: readonly Query[]): Match[] {
  const total = query.reduce((sum, q) => sum + q.weight, 0);
  if (total === 0) return [];
  return index
    .map((entry, order) => {
      const hit: string[] = [];
      let sum = 0;
      for (const q of query) {
        const strength = q.term ? (entry.terms.get(q.term) ?? 0) : q.stem && entry.stems.has(q.stem) ? 0.6 : 0;
        if (strength > 0) {
          hit.push(q.label);
          sum += q.weight * strength;
        }
      }
      return { claim: entry.claim, score: round(sum / total), terms: hit, order };
    })
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .map(({ claim, score, terms }) => ({ claim, score, terms }));
}

/** Nothing below this is ever kept, however weak the competition. */
const FLOOR = 0.25;
/** A claim also has to reach this share of the best score. */
const NEAR_BEST = 0.6;

export function searchClaims(query: string, limit = claims.length): Match[] {
  return score(rewrite(query).query).slice(0, limit);
}

export function answer(question: string): Answer {
  const { query, dropped, swapped } = rewrite(question);
  const retrieved = score(query);
  const threshold = round(Math.max(FLOOR, (retrieved[0]?.score ?? 0) * NEAR_BEST));
  const kept = retrieved.filter((m) => m.score >= threshold);
  const missing = query.filter((q) => q.weight >= 0.5 && !kept.some((m) => m.terms.includes(q.label)));
  return {
    question,
    rewritten: query.map((q) => q.label),
    dropped,
    swapped,
    retrieved,
    kept,
    threshold,
    enough: kept.length > 0,
    missing: missing.map((q) => q.label),
    listed: missing.filter((q) => q.term && listedAs(q.term).length > 0).map((q) => q.label),
    reason: kept.length > 0 ? undefined : query.length === 0 ? "no-terms" : retrieved.length === 0 ? "no-match" : "too-weak",
  };
}
