import { caseStudyFor } from "@/components/resume/proof";
import { LinkButton } from "@/components/ui/button";
import { Row } from "@/components/ui/row";
import { Section } from "@/components/ui/section";
import { education, roles } from "@/content/resume";
import { formatRange } from "@/lib/format";

/** The line that sums up each role. The résumé has the rest. */
const line: Record<string, string> = {
  nvidia: "Built a RAG assistant that drafts evidence-backed investigation reports.",
  lyza: "Taught Python and computational thinking.",
  azendian: "Designed data models and SQL pipelines for multiple higher education institutions in Singapore.",
};

type Entry = { id: string; title: string; place: string; words?: string; dates: string; href?: string };

const jobs: Entry[] = roles.map((role) => ({
  id: role.id,
  title: role.title,
  place: role.org,
  words: line[role.id],
  dates: formatRange(role.start, role.end),
  href: caseStudyFor(role.bullets),
}));
const degrees: Entry[] = education.map((e) => ({ id: e.award, title: e.award, place: e.school, dates: e.dates }));

function Entries({ entries }: { entries: Entry[] }) {
  return (
    <ul>
      {entries.map((e) => (
        <li key={e.id} data-reveal="words" data-hue={e.href?.replace("/work/", "")}>
          <Row href={e.href} className="grid gap-x-8 gap-y-1 lg:grid-cols-12 lg:items-baseline">
            <div className={e.words ? "lg:col-span-5" : "lg:col-span-10"}>
              <h3 className="type-subhead">{e.title}</h3>
              <p className="mt-0.5 text-trace">{e.place}</p>
            </div>
            {e.words ? <p className="text-ink-2 lg:col-span-5">{e.words}</p> : null}
            <p className="type-small text-ink-2 lg:col-span-2 lg:col-start-11 lg:text-right">{e.dates}</p>
          </Row>
        </li>
      ))}
    </ul>
  );
}

/** Work and study are two lists, with a bar between them that draws itself across as it scrolls in. */
export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <Entries entries={jobs} />
      <div aria-hidden data-reveal="bar" className="mt-8 h-1.5 rounded-full bg-tone-1 md:mt-10" />
      <section id="education" aria-labelledby="education-title" className="scroll-mt-20 pt-10 md:pt-14">
        <h2 id="education-title" data-reveal="words" className="type-title">Education</h2>
        <div className="mt-8 md:mt-10">
          <Entries entries={degrees} />
        </div>
      </section>
      <div className="mt-6 flex flex-wrap gap-3">
        <LinkButton href="/resume">Full résumé</LinkButton>
      </div>
    </Section>
  );
}
