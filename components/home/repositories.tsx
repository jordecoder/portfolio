import { Row } from "@/components/ui/row";
import { Section } from "@/components/ui/section";
import { repos } from "@/content/repos";
import { formatDate } from "@/lib/format";
import { getRepoLive } from "@/lib/github";

/** Language and last push come from GitHub, or from the saved copy when it doesn't answer. */
export async function Repositories() {
  const live = await getRepoLive();
  return (
    <Section id="repositories" title="Repositories">
      <ul className="grid lg:grid-cols-2 lg:gap-x-14">
        {repos.map((entry) => {
          const now = live[entry.repo];
          const pushed = now?.pushedAt ?? entry.lastPush;
          return (
            <li key={entry.repo} data-reveal="words" data-hue={entry.work}>
              <Row href={entry.href ?? `https://github.com/${entry.repo}`} className="h-full">
                <h3 className="type-subhead [overflow-wrap:anywhere]">{entry.title}</h3>
                <p className="mt-0.5">{entry.what}</p>
                <p className="type-small mt-2 flex flex-wrap justify-between gap-x-4 text-ink-2">
                  <span className="text-trace">{entry.role}</span>
                  <span>
                    {now?.language ?? entry.language}
                    {/* In someone else's repository, the last push says nothing about my work. */}
                    {entry.kind === "contribution" ? null : <>, updated <time dateTime={pushed.slice(0, 10)}>{formatDate(pushed, "short")}</time></>}
                  </span>
                </p>
              </Row>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
