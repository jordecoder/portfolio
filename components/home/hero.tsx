import type { CSSProperties } from "react";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { atAGlance, profile } from "@/content/profile";

const wait = (ms: number, from = 14) => ({ "--wait": `${ms}ms`, "--from": `${from}px` }) as CSSProperties;

export function Hero() {
  return (
    <section aria-labelledby="name" className="pt-10 pb-6 md:pt-16 md:pb-8">
      <Container>
        <h1 id="name" className="type-display rise" style={wait(0, 20)}>{profile.name}</h1>
        <p className="type-heading rise mt-3 max-w-[26ch] text-balance font-medium! text-trace md:mt-5" style={wait(70, 16)}>{profile.headline}</p>
        <p className="type-lead rise mt-5 max-w-[54ch] text-ink-2" style={wait(120, 12)}>{profile.intro}</p>
        <div className="rise mt-7 flex flex-wrap gap-3" style={wait(160, 10)}>
          <LinkButton href="/resume">Résumé</LinkButton>
          <LinkButton href={profile.github} look="soft">GitHub</LinkButton>
          <LinkButton href={profile.linkedin} look="soft">LinkedIn</LinkButton>
          <LinkButton href={`mailto:${profile.email}`} look="soft">Email</LinkButton>
        </div>
        <dl className="rise mt-10 grid gap-x-6 gap-y-6 rounded-[18px] bg-tint p-6 sm:grid-cols-2 md:mt-12 md:p-8 lg:grid-cols-4" style={wait(190, 10)}>
          {atAGlance.map(({ label, value, detail }) => (
            <div key={label}>
              <dt className="type-small text-trace">{label}</dt>
              <dd className="type-subhead mt-1">{value}</dd>
              <dd className="type-small mt-1 max-w-[30ch] text-pretty text-ink-2">{detail}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
