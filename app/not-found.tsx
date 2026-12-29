import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { profile } from "@/content/profile";
import { work } from "@/content/work";

export const metadata: Metadata = {
  title: "Page not found",
  description: "There is no page at this address. The pages that do exist are listed here.",
};

const pages = [
  { href: "/", title: "Home", about: "What I have built, with the evidence for each claim." },
  { href: "/#work", title: "Selected work", about: "The projects to read first." },
  { href: "/resume", title: "Résumé", about: "The full résumé, ready to print." },
  { href: "/fit", title: "Job fit", about: "Paste a job description and see which requirements have evidence." },
];

function PageList({ id, title, tone, rows }: {
  id: string;
  title: string;
  tone: "plain" | "evidence";
  rows: readonly { href: string; title: string; about: string }[];
}) {
  return (
    <div>
      <h3 id={id} className="type-subhead">{title}</h3>
      <ul aria-labelledby={id} className="mt-4 border-t border-rule">
        {rows.map((row) => (
          <li key={row.href} className="border-b border-rule pt-2 pb-4">
            <TextLink href={row.href} tone={tone} className="type-body inline-flex min-h-11 items-center font-medium">
              {row.title}
            </TextLink>
            <p className="type-small max-w-[60ch] text-ink-2">{row.about}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function NotFound() {
  return (
    <>
      <PageHeader
        title="There is no page at this address"
        lead={
          <p>
            The link may be old or mistyped. If one of my own links sent you here,{" "}
            <TextLink href={`mailto:${profile.email}`}>email me</TextLink> and I&apos;ll fix it.
          </p>
        }
      />
      <Section id="pages" title="Every page on this site">
        <div className="grid gap-x-6 gap-y-12 lg:grid-cols-2">
          <PageList id="main-pages" title="Main pages" tone="plain" rows={pages} />
          <PageList
            id="case-studies"
            title="Case studies"
            tone="evidence"
            rows={work.map((w) => ({ href: `/work/${w.slug}`, title: w.title, about: w.summary }))}
          />
        </div>
      </Section>
    </>
  );
}
