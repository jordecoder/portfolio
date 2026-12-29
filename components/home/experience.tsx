import { ClaimDisclosure } from "@/components/evidence/claim-disclosure";
import { fact } from "@/components/resume/entry";
import { LinkButton } from "@/components/ui/button";
import { cx } from "@/components/ui/cx";
import { Section } from "@/components/ui/section";
import { education, roles } from "@/content/resume";
import { formatRange } from "@/lib/format";

const line = "grid gap-x-6 gap-y-1 border-t border-rule lg:grid-cols-12 lg:items-baseline";

export function Experience() {
  return (
    <Section id="experience" title="Experience and education">
      <ul>
        {roles.map((role) => {
          const [first] = role.bullets;
          return (
            <li key={role.id} className={cx(line, "pt-6 pb-3 lg:py-3")}>
              <div className="lg:col-span-4 lg:col-start-3 lg:row-start-1">
                <h3 className="type-subhead">{role.title}</h3>
                <p className="mt-1">{role.org}</p>
              </div>
              <p className={cx(fact, "lg:col-span-2 lg:col-start-1 lg:row-start-1")}>{formatRange(role.start, role.end)}</p>
              {first ? (
                <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1">
                  {first.claim ? <ClaimDisclosure claimId={first.claim} label={first.text} showWork={false} /> : <p>{first.text}</p>}
                </div>
              ) : null}
            </li>
          );
        })}
        {education.map((entry) => (
          <li key={entry.award} className={cx(line, "py-6")}>
            <div className="lg:col-span-4 lg:col-start-3 lg:row-start-1">
              <h3 className="type-subhead">{entry.award}</h3>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:pl-7">
              <p>{entry.school}</p>
              {entry.note ? <p className="text-ink-2">{entry.note}</p> : null}
            </div>
            <p className={cx(fact, "lg:col-span-2 lg:col-start-1 lg:row-start-1")}>{entry.dates}</p>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3 border-t border-rule pt-8">
        <LinkButton href="/resume" look="solid">Open the full résumé</LinkButton>
        <LinkButton href="/jordan-goh-resume.pdf" look="line" download>Download the PDF</LinkButton>
      </div>
    </Section>
  );
}
