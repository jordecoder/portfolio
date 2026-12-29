import { caseStudyFor } from "@/components/resume/proof";
import { LinkButton } from "@/components/ui/button";
import { Row } from "@/components/ui/row";
import { Section } from "@/components/ui/section";
import { education, roles } from "@/content/resume";
import { formatRange } from "@/lib/format";

/** The line that sums up each role. The résumé has the rest. */
const line: Record<string, string> = {
  nvidia: "Built a retrieval assistant that drafts investigation reports from evidence.",
  lyza: "Taught Python and computational thinking.",
  azendian: "Designed data models and SQL pipelines for an education analytics platform.",
};

const entries = [
  ...roles.map((role) => ({ id: role.id, title: role.title, place: role.org, words: line[role.id], dates: formatRange(role.start, role.end), href: caseStudyFor(role.bullets) })),
  ...education.map((e) => ({ id: e.award, title: e.award, place: e.school, words: e.note, dates: e.dates, href: undefined })),
];

export function Experience() {
  return (
    <Section id="experience" title="Experience and education">
      <ul>
        {entries.map((e) => (
          <li key={e.id} data-reveal="words" data-hue={e.href?.replace("/work/", "")}>
            <Row href={e.href} className="grid gap-x-8 gap-y-1 lg:grid-cols-12 lg:items-baseline">
              <div className="lg:col-span-5">
                <h3 className="type-subhead">{e.title}</h3>
                <p className="mt-0.5 text-trace">{e.place}</p>
              </div>
              <p className="text-ink-2 lg:col-span-5">{e.words}</p>
              <p className="type-small text-ink-2 lg:col-span-2 lg:text-right">{e.dates}</p>
            </Row>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <LinkButton href="/resume">Full résumé</LinkButton>
        <LinkButton href="/jordan-goh-resume.pdf" look="soft" download>Download PDF</LinkButton>
      </div>
    </Section>
  );
}
