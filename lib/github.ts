import { repos, type RepoEntry } from "@/content/repos";

export type RepoLive = { repo: string; pushedAt: string; language: string; from: "github" | "snapshot" };

const HOUR = 3600;
const TIMEOUT_MS = 3000;

function snapshot(entry: RepoEntry): RepoLive {
  return { repo: entry.repo, pushedAt: entry.lastPush, language: entry.language, from: "snapshot" };
}

/** Null for anything unexpected: a refusal, a rate limit, HTML instead of JSON, or a date that isn't one. */
async function ask(entry: RepoEntry, signal: AbortSignal): Promise<RepoLive | null> {
  // Optional and server only. GitHub allows 60 anonymous requests an hour per address, and hosts share addresses.
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(`https://api.github.com/repos/${entry.repo}`, {
    signal,
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "portfolio-site",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    next: { revalidate: HOUR },
  });
  if (!response.ok) return null;
  const body: unknown = await response.json();
  if (typeof body !== "object" || body === null) return null;
  const { pushed_at: pushedAt, language } = body as { pushed_at?: unknown; language?: unknown };
  if (typeof pushedAt !== "string" || Number.isNaN(Date.parse(pushedAt))) return null;
  return {
    repo: entry.repo,
    pushedAt,
    // GitHub reports no language for a repository that is all Markdown.
    language: typeof language === "string" && language ? language : entry.language,
    from: "github",
  };
}

async function askOrFallBack(entry: RepoEntry): Promise<RepoLive> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  // Aborting is not enough by itself: Next drops the signal when it refreshes a stale entry.
  const timeout = new Promise<null>((resolve) => {
    timer = setTimeout(() => {
      resolve(null);
      controller.abort();
    }, TIMEOUT_MS);
  });
  try {
    return (await Promise.race([ask(entry, controller.signal), timeout])) ?? snapshot(entry);
  } catch {
    return snapshot(entry);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Asks GitHub about the repositories named in content/repos.ts and no others. Never throws:
 * a repository GitHub doesn't answer for keeps its snapshot figures and says so in `from`.
 */
export async function getRepoLive(): Promise<Record<string, RepoLive>> {
  const live = await Promise.all(repos.map(askOrFallBack));
  return Object.fromEntries(live.map((entry) => [entry.repo, entry]));
}
