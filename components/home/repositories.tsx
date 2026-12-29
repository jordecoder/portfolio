import { SourceLink } from "@/components/evidence/source-link";
import { RepoIndex } from "@/components/repos/repo-index";
import { Mono } from "@/components/ui/mono";
import { Section } from "@/components/ui/section";
import { claimById } from "@/content/claims";
import { sourceById } from "@/content/sources";
import { formatDate } from "@/lib/format";
import { getRepoLive } from "@/lib/github";

const open = claimById["llama-open"];
const llama = sourceById["llama-pr"];
/** The day someone looked at the pull request on GitHub. Change it only after looking again. */
const llamaLastChecked = "2026-12-29";

export async function Repositories() {
  const live = await getRepoLive();
  return (
    <Section id="repositories" title="Repositories and open source">
      <RepoIndex live={live} />
      <div className="mt-12 grid gap-x-6 gap-y-4 lg:grid-cols-12">
        <h3 className="type-subhead lg:col-span-4">Open at LlamaIndex, not merged</h3>
        <div className="max-w-[65ch] lg:col-span-8">
          <p>{open.text}</p>
          <p className="mt-2">{open.limit}</p>
          <p className="type-small mt-4 flex flex-wrap items-baseline gap-x-4">
            <SourceLink id="llama-pr" />
            <Mono className="text-ink-2">{llama.ref}</Mono>
          </p>
          <p className="type-small mt-2 text-ink-2">
            {llama.date ? `Opened on ${formatDate(llama.date)}, l` : "L"}ast checked on {formatDate(llamaLastChecked)}.
          </p>
        </div>
      </div>
    </Section>
  );
}
