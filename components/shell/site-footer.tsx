import { profile } from "@/content/profile";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { CopyEmail } from "./copy-email";

export function SiteFooter() {
  return (
    <footer data-shell="footer" data-solid>
      <Container className="pt-14 pb-10 md:pt-20 md:pb-12">
        <section id="contact" aria-labelledby="contact-title" className="grid gap-x-12 gap-y-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 id="contact-title" className="type-title">Get in touch</h2>
            <p className="mt-2">
              <a href={`mailto:${profile.email}`} className="text-link type-heading inline-block py-2.5 [overflow-wrap:anywhere]">{profile.email}</a>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <CopyEmail email={profile.email} />
            <LinkButton href={profile.linkedin} look="line">LinkedIn</LinkButton>
            <LinkButton href={profile.github} look="line">GitHub</LinkButton>
            <LinkButton href="/jordan-goh-resume.pdf" look="line" download>Résumé PDF</LinkButton>
          </div>
        </section>
        <p className="type-small mt-14 text-ink-2">{profile.name}, {profile.location}</p>
      </Container>
    </footer>
  );
}
