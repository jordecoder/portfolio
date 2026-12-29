import type { ReactNode } from "react";
import { SourceLink } from "@/components/evidence/source-link";
import { OpenQuakeChange } from "@/components/repos/openquake-change";
import { cx } from "@/components/ui/cx";
import { Panel } from "@/components/ui/panel";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { CommandExpiry } from "@/components/work/diagrams";
import { Facts } from "@/components/work/facts";
import { GuardCases } from "@/components/work/guard-cases";
import { WeeklyListings } from "@/components/work/weekly-listings";
import { claimById } from "@/content/claims";
import { sourceById } from "@/content/sources";
import { work, workBySlug, type Work } from "@/content/work";

const merged = claimById["openquake-merged"];
const film = sourceById["robot-video"];
const filmUrl = film.url ?? "";

/** Four projects. What each one can show decides the shape of its row; the words always start at the left edge. */
export function SelectedWork() {
  const { sentinel, openquake, internsearch, robot } = workBySlug;
  return (
    <Section id="work" title="Selected work">
      <Row work={sentinel}>
        <div className="lg:col-span-4">
          <Words work={sentinel} />
          <Facts work={sentinel} className="mt-6">
            <div className="col-span-2">
              <dt className="type-small text-ink-2">Award</dt>
              <dd>
                {claimById["dell-award"].short}
                <SourceLink id="no-public" className="type-small block" />
              </dd>
            </div>
          </Facts>
          <Links><CaseLink work={sentinel} /></Links>
        </div>
        <div className="lg:col-span-8"><GuardCases size="compact" /></div>
      </Row>
      <Row work={openquake}>
        <div className="lg:col-span-4">
          <Words work={openquake} />
          <Facts work={openquake} className="mt-6" />
          <Links><CaseLink work={openquake} /></Links>
        </div>
        <OpenQuakeChange className="lg:col-span-8" sources={merged.sources} limit={merged.limit} />
      </Row>
      <Row work={internsearch}>
        <WordsBesideFacts work={internsearch} />
        <div className="lg:col-span-12"><WeeklyListings size="compact" /></div>
      </Row>
      <Row work={robot}>
        <div className="lg:col-span-4">
          <Words work={robot} />
          <Facts work={robot} className="mt-6" />
          <Links>
            <CaseLink work={robot} />
            <TextLink href={filmUrl} tone="evidence" className={linkClass}>
              Watch the video<span className="sr-only">: {film.title}</span>
            </TextLink>
          </Links>
        </div>
        <Panel className="lg:col-span-8"><CommandExpiry /></Panel>
      </Row>
      {work.filter((w) => !w.featured).map((w) => (
        <article key={w.slug} data-hue={w.slug} className="grid gap-x-6 border-t border-rule py-6 lg:grid-cols-12">
          <h3 className="type-subhead text-trace lg:col-span-4">{w.title}</h3>
          <p className="mt-1 max-w-[60ch] text-ink-2 lg:col-span-6 lg:mt-0">{w.summary}</p>
          <div className="lg:col-span-2 lg:-mt-2 lg:justify-self-end"><CaseLink work={w} /></div>
        </article>
      ))}
    </Section>
  );
}

function Row({ work: w, children }: { work: Work; children: ReactNode }) {
  return <article data-hue={w.slug} className="grid gap-x-6 gap-y-8 border-t border-rule py-12 lg:grid-cols-12">{children}</article>;
}

function Words({ work: w }: { work: Work }) {
  return (
    <>
      <h3 className="type-heading text-trace">{w.title}</h3>
      <p className="type-lead mt-2 max-w-[44ch]">{w.summary}</p>
    </>
  );
}

/** Read in order on a phone: what it is, who did what, the link. On a wide screen the facts move to the right. */
function WordsBesideFacts({ work: w }: { work: Work }) {
  return (
    <div className="grid gap-x-6 lg:col-span-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
      <div className="lg:col-span-7"><Words work={w} /></div>
      <Facts work={w} className="mt-6 lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1 lg:mt-0" />
      <div className="lg:col-span-7"><Links><CaseLink work={w} /></Links></div>
    </div>
  );
}

const linkClass = "inline-flex min-h-11 items-center";

function Links({ children }: { children: ReactNode }) {
  return <p className="mt-4 flex flex-wrap gap-x-6">{children}</p>;
}

function CaseLink({ work: w }: { work: Work }) {
  return (
    <TextLink href={`/work/${w.slug}`} tone="evidence" className={cx(linkClass, "whitespace-nowrap")}>
      Open the case study<span className="sr-only">: {w.title}</span>
    </TextLink>
  );
}
