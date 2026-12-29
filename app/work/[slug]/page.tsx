import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { ClaimDisclosure } from "@/components/evidence/claim-disclosure";
import { SourceLink, SourceList } from "@/components/evidence/source-link";
import { OpenQuakeChange } from "@/components/repos/openquake-change";
import { PageHeader, Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { CommandExpiry, RetrievalStages, SentinelParts } from "@/components/work/diagrams";
import { Facts } from "@/components/work/facts";
import { GuardCases } from "@/components/work/guard-cases";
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
  return item ? { title: item.title, description: item.summary, alternates: { canonical: `/work/${slug}` } } : {};
}

/** One project reads as one piece, so its parts sit closer together than the sections of the home page. */
const close = "scroll-mt-0! py-8! md:py-10! lg:py-14!";

/** The one picture each project earns. A project without one goes straight to the words. */
const visuals: Partial<Record<WorkSlug, { id: string; title: string; body: ReactNode }>> = {
  sentinel: { id: "cases", title: "The 33 cases", body: <GuardCases /> },
  openquake: { id: "change", title: "The change", body: <OpenQuakeChange /> },
  internsearch: { id: "listings", title: "Every listing so far", body: <WeeklyListings /> },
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
  // One claim: its evidence starts open, followed by any link it doesn't cite. More than one: the links go at the top.
  const single = item.claims.length === 1;
  const extra = single ? item.links.filter((id) => !claimById[item.claims[0]].sources.includes(id)) : [];

  return (
    <article data-hue={item.slug}>
      <PageHeader title={item.title} lead={item.summary} solid>
        <Facts work={item} stack className="md:grid-cols-2 lg:grid-cols-[4fr_3fr_2fr_3fr]">
          {!single && (
            <div className="md:col-span-full">
              <dt className="type-small text-ink-2">Go straight to</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-6">
                  {item.links.map((id) => (
                    <li key={id}><SourceLink id={id} className="inline-flex min-h-11 items-center" /></li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </Facts>
      </PageHeader>

      <Section id="evidence" title="Evidence" className={close}>
        <div className="grid gap-x-6 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {item.claims.map((id) => (
              <ClaimDisclosure key={id} claimId={id} showWork={false} defaultOpen={single} />
            ))}
            {extra.length > 0 && <SourceList ids={extra} showDetail className="mt-6" />}
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="type-subhead">Limits</h3>
            <ul className="mt-4 space-y-4">
              {item.limits.map((limit) => (
                <li key={limit} className="border-t border-rule pt-4">{limit}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {visual && (
        <Section id={visual.id} title={visual.title} className={close}>
          {visual.body}
        </Section>
      )}

      <Section id="how" title="How it was done" className={close}>
        {item.sections.map((s) => (
          <div key={s.heading} className="grid gap-x-6 gap-y-3 border-t border-rule py-8 lg:grid-cols-12">
            <h3 className="type-subhead lg:col-span-4">{s.heading}</h3>
            <div className="max-w-[65ch] space-y-4 lg:col-span-7">
              {s.body.map((p) => <p key={p}>{p}</p>)}
            </div>
            {diagrams[item.slug]?.[s.heading] && (
              <div className="mt-5 mb-4 lg:col-span-12">{diagrams[item.slug]?.[s.heading]}</div>
            )}
          </div>
        ))}
        <p className="border-t border-rule pt-8">
          Next: <span data-hue={next.slug}><TextLink href={`/work/${next.slug}`} tone="evidence" className="inline-flex min-h-11 items-center">{next.title}</TextLink></span>
        </p>
      </Section>
    </article>
  );
}
