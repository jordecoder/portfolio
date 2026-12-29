import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bullets, Entry, railCell, row } from "@/components/resume/entry";
import { caseStudyFor, proofFor } from "@/components/resume/proof";
import { publicSite } from "@/components/resume/site-address";
import { Container } from "@/components/ui/container";
import { cx } from "@/components/ui/cx";
import { PageHeader } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { profile } from "@/content/profile";
import { education, openSource, projects, roles, skills, type Project } from "@/content/resume";
import { formatRange } from "@/lib/format";
import "./print.css";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${profile.name}. Experience, projects and skills.`,
  alternates: { canonical: "/resume" },
};

const contacts = [
  [`mailto:${profile.email}`, profile.email],
  [profile.github, profile.github.replace("https://", "")],
  [profile.linkedin, profile.linkedin.replace("https://", "")],
] as const;

function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section data-part="section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="type-heading">{title}</h2>
      <div data-part="rows" className="mt-6 grid gap-8">{children}</div>
    </section>
  );
}

const projectEntry = (p: Project) => (
  <Entry key={p.id} title={p.title} dates={formatRange(p.start, p.end, "Present")} facts={p.stack} link={p.href} proof={proofFor[p.id]}>
    <Bullets bullets={p.bullets} />
  </Entry>
);

export default function ResumePage() {
  return (
    <div data-resume="">
      <PageHeader title={profile.name} lead={<p data-print="hide">{profile.role}</p>}>
        <ul data-part="contact" className="type-small flex flex-wrap items-center gap-x-6">
          <li>{profile.location}</li>
          {contacts.map(([href, text]) => (
            <li key={href}>
              <TextLink href={href} className="inline-flex min-h-11 items-center">{text}</TextLink>
            </li>
          ))}
          {publicSite ? (
            <li data-print="only" data-part="site"><a href={publicSite}>{publicSite.replace("https://", "")}</a></li>
          ) : null}
        </ul>
      </PageHeader>
      <Container className="pb-16 md:pb-24">
        <div data-part="sheet" className="grid gap-14">
          <Part id="education" title="Education">
            {education.map((entry) => (
              <Entry key={entry.award} title={entry.award} school={entry.school} dates={entry.dates} />
            ))}
          </Part>
          <Part id="experience" title="Experience">
            {roles.map((role) => (
              <Entry key={role.id} title={role.title} org={role.org} dates={formatRange(role.start, role.end, "Present")} link={caseStudyFor(role.bullets)} proof={proofFor[role.id]}>
                <Bullets bullets={role.bullets} />
              </Entry>
            ))}
          </Part>
          <Part id="projects" title="Projects">{projects.map(projectEntry)}</Part>
          <Part id="open-source" title="Open source">{openSource.map(projectEntry)}</Part>
          <Part id="skills" title="Technical skills">
            <dl data-part="skills" className="grid gap-3">
              {skills.map((group) => (
                <div key={group.group} className={row}>
                  <dt className={cx(railCell, "type-small text-trace")}>{group.group}</dt>
                  <dd className="leading-normal lg:col-span-9 lg:col-start-4">{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Part>
        </div>
      </Container>
    </div>
  );
}
