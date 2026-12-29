import Link from "next/link";
import { profile } from "@/content/profile";
import { Container } from "@/components/ui/container";
import { isPage } from "@/components/ui/href";
import { Mono } from "@/components/ui/mono";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { CopyEmail } from "./copy-email";

const elsewhere = [
  { name: "LinkedIn", href: profile.linkedin, text: profile.linkedin.replace("https://", "") },
  { name: "GitHub", href: profile.github, text: profile.github.replace("https://", "") },
  { name: "Résumé", href: "/jordan-goh-resume.pdf", text: "Download the PDF", download: true },
];

const pages = [
  { href: "/#work", label: "Selected work" },
  { href: "/#repositories", label: "Repositories" },
  { href: "/resume", label: "Résumé" },
  { href: "/fit", label: "Job fit" },
  { href: "/resume.json", label: <Mono>resume.json</Mono> },
  { href: "/llms.txt", label: <Mono>llms.txt</Mono> },
];

export function SiteFooter() {
  return (
    <footer data-shell className="border-t border-rule">
      <Section id="contact" title="Contact" intro="Email me about anything here, including the work with no public link.">
        <div className="grid gap-x-6 gap-y-8 lg:grid-cols-12 lg:items-end">
          <div className="@container lg:col-span-8">
            {/* The narrow end of the width axis lets the address run large and still fit a phone on one line. */}
            <a
              href={`mailto:${profile.email}`}
              className="inline-block text-[min(12.75cqi,6rem)] leading-[1.2] font-semibold tracking-[-0.02em] whitespace-nowrap text-ink underline decoration-2 underline-offset-[0.25em] font-stretch-75% hover:decoration-4"
            >
              {profile.email}
            </a>
            <div className="mt-8">
              <CopyEmail email={profile.email} />
            </div>
          </div>
          <dl className="type-small border-t border-rule lg:col-span-4">
            {elsewhere.map(({ name, href, text, download }) => (
              <div key={name} className="grid grid-cols-[6rem_1fr] items-center border-b border-rule">
                <dt className="text-ink-2">{name}</dt>
                <dd>
                  <TextLink href={href} download={download} className="inline-flex min-h-11 items-center">
                    {text}
                  </TextLink>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      <Container className="type-small flex flex-col gap-x-8 pb-6 text-ink-2 md:flex-row md:items-center md:justify-between">
        <p className="py-2.5">
          {profile.name}, {profile.location}
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">
            {pages.map(({ href, label }) => {
              const classes = "inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:text-ink hover:underline";
              return (
                <li key={href}>
                  {isPage(href) ? (
                    <Link href={href} className={classes}>{label}</Link>
                  ) : (
                    <a href={href} className={classes}>{label}</a>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
