import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ReorderItem } from "@/components/motion/reorder";
import { Bullets, Entry, fact, railCell, row } from "@/components/resume/entry";
import { EvidenceSheet } from "@/components/resume/evidence-sheet";
import { lensLabel, lensPdf, orderProjects, orderSkills, readLens, rolesInOrder, sectionOrder } from "@/components/resume/lens";
import { LensSwitch } from "@/components/resume/lens-switch";
import { PrintButton } from "@/components/resume/print-button";
import { publicSite } from "@/components/resume/site-address";
import { caseStudyFor, proofFor } from "@/components/resume/proof";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cx } from "@/components/ui/cx";
import { PageHeader } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { profile } from "@/content/profile";
import { education, type Lens } from "@/content/resume";
import { formatRange } from "@/lib/format";
import "./print.css";

type Props = { searchParams: Promise<{ lens?: string | string[] }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const lens = readLens((await searchParams).lens);
  return {
    // The title changes with the lens, so the change is announced and a shared link says what it is.
    title: lens === "data" ? "Résumé" : `Résumé, ${lensLabel(lens)}`,
    description: `Résumé of ${profile.name}. Each line opens the evidence behind it.`,
    alternates: { canonical: "/resume" },
  };
}

const contacts = [
  [`mailto:${profile.email}`, profile.email],
  [profile.github, profile.github.replace("https://", "")],
  [profile.linkedin, profile.linkedin.replace("https://", "")],
] as const;

function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section data-part="section" aria-labelledby={`${id}-title`} className="border-t border-rule pt-6">
      <h2 id={`${id}-title`} className="type-subhead">{title}</h2>
      <div data-part="rows" className="mt-6 grid gap-8">{children}</div>
    </section>
  );
}

function Experience({ lens }: { lens: Lens }) {
  return (
    <Part id="experience" title="Experience">
      {rolesInOrder.map((role) => (
        <Entry key={role.id} title={role.title} org={role.org} dates={formatRange(role.start, role.end, "Present")} link={caseStudyFor(role.bullets)} proof={proofFor[role.id]}>
          <Bullets owner={role.id} bullets={role.bullets} lens={lens} />
        </Entry>
      ))}
    </Part>
  );
}

function Projects({ lens }: { lens: Lens }) {
  return (
    <Part id="projects" title="Projects">
      {orderProjects(lens).map((project) => (
        <ReorderItem key={project.id} id={project.id} as="div">
          <Entry title={project.title} dates={formatRange(project.start, project.end, "Present")} facts={project.stack} link={project.href} proof={proofFor[project.id]}>
            <Bullets owner={project.id} bullets={project.bullets} lens={lens} />
          </Entry>
        </ReorderItem>
      ))}
    </Part>
  );
}

export default async function ResumePage({ searchParams }: Props) {
  const lens = readLens((await searchParams).lens);
  return (
    <div data-resume={lens}>
      <PageHeader title={profile.name}>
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
        <div data-print="hide" className="mb-12 flex flex-wrap items-start justify-between gap-6">
          <div>
            <LensSwitch lens={lens} />
            <p className={cx(fact, "mt-3")}>
              The same facts in a different order. Lines further from the lens are grey. None are left out.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <LinkButton href={lensPdf(lens)} download>Download the PDF</LinkButton>
            <PrintButton />
          </div>
        </div>
        <div data-part="sheet" className="grid gap-12">
          <Part id="education" title="Education">
            {education.map((entry) => (
              <Entry key={entry.award} title={entry.award} school={entry.school} dates={entry.dates} facts={entry.note} />
            ))}
          </Part>
          {sectionOrder[lens].map((part) => (
            <ReorderItem key={part} id={part} as="div">
              {part === "experience" ? <Experience lens={lens} /> : <Projects lens={lens} />}
            </ReorderItem>
          ))}
          <Part id="skills" title="Skills">
            <dl data-part="skills" className="grid gap-3">
              {orderSkills(lens).map((group) => (
                <ReorderItem key={group.group} id={group.group} as="div" className={cx(row, !group.lens.includes(lens) && "text-ink-2")}>
                  <dt className={cx(railCell, "type-small [font-stretch:88%]")}>{group.group}</dt>
                  <dd className="leading-normal lg:col-span-9 lg:col-start-4">{group.items.join(", ")}</dd>
                </ReorderItem>
              ))}
            </dl>
          </Part>
          <EvidenceSheet />
        </div>
      </Container>
    </div>
  );
}
