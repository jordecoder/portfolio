import { SourceLink } from "@/components/evidence/source-link";
import { cx } from "@/components/ui/cx";
import { repos, repoSnapshotDate } from "@/content/repos";
import type { SourceId } from "@/content/sources";
import { formatDate } from "@/lib/format";
import type { RepoLive } from "@/lib/github";
import target from "./targets.module.css";

/** Where a reader should land first. In a team repository, that is the part I wrote. */
const startWith: Record<string, readonly SourceId[]> = {
  "jordecoder/internsearch": ["intern-tests", "intern-workflow"],
  "sitwansuey/csc3104_sentinel": ["guard-readme", "approval-commit", "dashboard-pr"],
  "gem/oq-engine": ["oq-pr"],
  "sitwansuey/inf2004_embedded_systems": ["robot-motion", "robot-tests"],
  "jordecoder/work-samples": ["rag-case", "azendian-case"],
};

const columns = "lg:grid lg:grid-cols-[minmax(0,3.4fr)_minmax(0,2fr)_minmax(0,2.2fr)_5rem_6rem] lg:gap-x-6";
/** Below 1024px each fact carries its own label. Above it, the column headings do. */
const label = "text-ink-2 lg:sr-only";

/** Says plainly which figures are fresh. Nothing is hidden when GitHub doesn't answer. */
function freshness(live: Record<string, RepoLive>): string {
  const old = repos.filter((entry) => live[entry.repo]?.from !== "github");
  const date = formatDate(repoSnapshotDate, "short");
  if (old.length === 0) return "Languages and push dates come from GitHub.";
  if (old.length === repos.length) return `Languages and push dates are as of ${date}.`;
  const names = new Intl.ListFormat("en-GB").format(old.map((entry) => entry.title));
  return `Languages and push dates come from GitHub. For ${names}, they are as of ${date}.`;
}

export function RepoIndex({ live }: { live: Record<string, RepoLive> }) {
  return (
    <div>
      <div aria-hidden="true" className={cx("type-small hidden pb-3 text-ink-2", columns)}>
        <span>Repository</span>
        <span>My part</span>
        <span>Start with</span>
        <span>Language</span>
        <span>Last push</span>
      </div>
      <ul className="border-b border-rule">
        {repos.map((entry) => {
          const [owner, name] = entry.repo.split("/");
          const now = live[entry.repo];
          const pushed = now?.pushedAt ?? entry.lastPush;
          const start = startWith[entry.repo];
          return (
            <li
              key={entry.repo}
              data-hue={entry.work}
              className={cx("border-t border-rule py-6 md:grid md:grid-cols-2 md:gap-x-6 lg:py-5", columns)}
            >
              <div>
                <h3 className="font-mono text-[1.0625rem] leading-snug">
                  <a href={`https://github.com/${entry.repo}`} className={cx("text-link text-trace", target.name)}>
                    {owner}/<wbr />
                    <b>{name}</b>
                  </a>
                </h3>
                <p className="mt-1">{entry.what}</p>
              </div>
              <dl className="type-small mt-3 grid grid-cols-[5rem_minmax(0,1fr)] gap-x-4 gap-y-1 md:mt-0 lg:col-span-4 lg:grid-cols-subgrid lg:gap-x-6">
                <dt className={label}>My part</dt>
                <dd className="lg:col-start-1 lg:row-start-1">
                  {entry.role}
                  {entry.tests ? <span className="block">{entry.tests}</span> : null}
                </dd>
                <dt className={label}>Language</dt>
                <dd className="lg:col-start-3 lg:row-start-1">{now?.language ?? entry.language}</dd>
                <dt className={label}>Last push</dt>
                <dd className="lg:col-start-4 lg:row-start-1">
                  <time dateTime={pushed.slice(0, 10)}>{formatDate(pushed, "short")}</time>
                </dd>
                {start ? (
                  <>
                    <dt className={cx(label, target.label)}>Start with</dt>
                    <dd className="lg:col-start-2 lg:row-start-1">
                      <ul className={target.stacked}>
                        {start.map((id) => (
                          <li key={id}><SourceLink id={id} /></li>
                        ))}
                      </ul>
                    </dd>
                  </>
                ) : null}
              </dl>
            </li>
          );
        })}
      </ul>
      <p className="type-small mt-4 text-ink-2">{freshness(live)}</p>
    </div>
  );
}
