import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClaimItem } from "@/components/evidence/claim";
import { SourceChips } from "@/components/evidence/source-link";
import { OpenQuakeChange } from "@/components/repos/openquake-change";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { AskDemo } from "@/components/work/ask-demo";
import { CommandExpiry, RetrievalStages, SentinelParts } from "@/components/work/diagrams";
import { Facts } from "@/components/work/facts";
import { GuardExplorer } from "@/components/work/guard-explorer";
import { Tile } from "@/components/work/tile";
import { WeeklyListings } from "@/components/work/weekly-listings";
import { claimById, type WorkSlug } from "@/content/claims";
import { work } from "@/content/work";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = work.find((w) => w.slug === slug);
  return item ? { title: item.title, description: `${item.result}. ${item.summary}`, alternates: { canonical: `/work/${slug}` } } : {};
}

/** One project reads as one piece, so its parts sit closer together than the sections of the home page. */
const close = "py-8! md:py-10! lg:py-12!";

/** The one thing to look at or try in each project. A project without one goes straight to the words. */
const visuals: Partial<Record<WorkSlug, { id: string; title: string; body: ReactNode }>> = {
  sentinel: { id: "cases", title: "Try it on 33 test cases", body: <GuardExplorer /> },
  openquake: { id: "change", title: "The change", body: <OpenQuakeChange /> },
  internsearch: { id: "listings", title: "Every week so far", body: <WeeklyListings /> },
  "agentic-rag": { id: "ask", title: "Try the idea", body: <AskDemo /> },
};
/** Diagrams that explain one section of the write-up, by project and section heading. */
const diagrams: Partial<Record<WorkSlug, Record<string, ReactNode>>> = {
  sentinel: { "The problem": <SentinelParts /> },
  robot: { "What I built": <CommandExpiry /> },
  "agentic-rag": { "The approach": <RetrievalStages /> },
};

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = work.findIndex((w) => w.slug === slug);
  if (index < 0) notFound();
  const item = work[index];
  const next = work[(index + 1) % work.length];
  const visual = visuals[item.slug];
  // With one claim, the header already says it, so its sources go straight under the introduction.
  const single = item.claims.length === 1;
  const links = single ? [...new Set([...item.links, ...claimById[item.claims[0]].sources])] : item.links.slice(0, 2);

  return (
    <article data-hue={item.slug}>
      <Container className="pt-10 pb-8 md:pt-16 md:pb-10">
        <div data-row className="grid gap-y-8 lg:grid-cols-12 lg:items-center lg:gap-x-12">
          <div className="lg:col-span-5">
            <h1 className="type-title">{item.title}</h1>
            <p className="type-heading mt-3 max-w-[24ch] text-trace">{item.result}</p>
            <p className="type-lead mt-4 max-w-[48ch] text-ink-2">{item.summary}</p>
            <SourceChips ids={links} about={item.title} className="mt-6" />
          </div>
          <div className="lg:col-span-7">
            <Tile slug={item.slug} onArrival={false} />
          </div>
        </div>
        <Facts work={item} className="mt-10 md:mt-14" />
      </Container>

      {!single && (
        <Section id="results" title="Results" className={close}>
          <ul className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
            {item.claims.map((id) => <li key={id} data-reveal="words"><ClaimItem id={id} /></li>)}
          </ul>
        </Section>
      )}

      {visual && (
        <Section id={visual.id} title={visual.title} className={close}>
          <div data-reveal>{visual.body}</div>
        </Section>
      )}

      {item.sections.length > 0 && (
        <Section id="how" title="How it works" className={close}>
          <div className="space-y-12 md:space-y-14">
            {item.sections.map((s) => (
              <div key={s.heading} data-reveal="words" className="grid gap-x-12 gap-y-3 lg:grid-cols-12">
                <h3 className="type-subhead lg:col-span-4">{s.heading}</h3>
                <div className="max-w-[62ch] space-y-4 lg:col-span-8">
                  {s.body.map((p) => <p key={p}>{p}</p>)}
                </div>
                {diagrams[item.slug]?.[s.heading] && (
                  <div className="mt-5 lg:col-span-12">{diagrams[item.slug]?.[s.heading]}</div>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      <Container className="pt-4 pb-16 md:pb-24">
        <Link
          href={`/work/${next.slug}`}
          data-hue={next.slug}
          data-row
          data-reveal
          className="press-soft -mx-4 grid items-center gap-x-12 gap-y-6 rounded-[22px] p-4 fine-hover:bg-tint sm:grid-cols-[minmax(0,18rem)_1fr] md:-mx-6 md:p-6"
        >
          <span className="sm:order-2">
            <span className="type-small block text-trace">Next project</span>
            <span className="type-heading mt-1 block">{next.title}</span>
            <span className="mt-1 block text-ink-2">{next.result}</span>
          </span>
          <Tile slug={next.slug} onArrival={false} />
        </Link>
      </Container>
    </article>
  );
}
