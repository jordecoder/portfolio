import Link from "next/link";
import type { CSSProperties } from "react";
import { Container } from "@/components/ui/container";
import { claimById, heroClaimIds } from "@/content/claims";
import { profile } from "@/content/profile";
import { sourceById } from "@/content/sources";
import { workBySlug, type Work } from "@/content/work";
import { HeroThreads } from "./hero-map-threads";
import styles from "./hero-map.module.css";

type HeroClaimId = (typeof heroClaimIds)[number];

/** Says where a claim comes from. OpenQuake needs none, because its short form already names the project. */
const origin: Record<HeroClaimId, "title" | "team" | null> = {
  "openquake-merged": null,
  "guard-zero-unsafe": "title",
  "internsearch-uptime": "title",
  "robot-motion": "title",
  "rag-gate": "team",
};

const rows = heroClaimIds.map((id) => {
  const claim = claimById[id];
  const work: Work = workBySlug[claim.work!];
  const from = origin[id];
  return {
    claim,
    work,
    from: from && work[from],
    // Every claim here has a limit but the robot, where the thing to be plain about is the shared work.
    note: claim.limit ?? `${work.team}.`,
    sources: claim.sources.map((s) => sourceById[s]),
  };
});

/** Positions on the wide layout's grid of half rows. `--foot` is the step an underline stands on. */
const foot = (step: number) => ({ "--foot": step }) as CSSProperties;
const before = (row: number) => rows.slice(0, row).reduce((n, r) => n + r.sources.length, 0);
const sourceFoot = (row: number, n: number) => 2 * (before(row) + n + 1) + 2 * row + 1;
const claimFoot = (row: number) => 11 + 6 * row;
const steps = 2 * (before(rows.length) + rows.length);
/** A block starts in the gap above its first source and runs down to its last. */
const block = (row: number, count: number) => ({ "--from": 2 * (before(row) + row) + 1, "--span": 2 * (count + 1) }) as CSSProperties;

/** "docs/evaluation.md" as folder and file, so tight layouts can drop the folder. */
const splitRef = (ref = "") => {
  const cut = ref.lastIndexOf("/") + 1;
  return [ref.slice(0, cut), ref.slice(cut)] as const;
};

/**
 * Claims on white, sources on a block of their project's colour, joined by the lines HeroThreads draws.
 * In the HTML each claim is followed by its own sources, so the order holds with no script.
 */
export function HeroMap() {
  return (
    <section id="claims" aria-labelledby="claims-title" className="pt-10 pb-16 md:pb-24 lg:pt-12 lg:pb-28">
      <Container>
        <h1 id="claims-title" className="type-display">{profile.headline}</h1>
        <div className={styles.map} style={{ "--steps": steps } as CSSProperties}>
          <div className={styles.intro}>
            <p className="type-heading" data-text>{profile.name}</p>
            <p className="type-lead mt-1 font-medium" data-text>{profile.role}</p>
            <p className="type-lead mt-2 text-ink-2" data-text>{profile.intro}</p>
          </div>
          <ul className={styles.claims}>
            {rows.map(({ claim, work, from, note, sources }, i) => (
              <li key={claim.id} className={styles.row} data-claim={claim.id} data-hue={work.slug}>
                <span aria-hidden="true" className={styles.block} style={block(i, sources.length)} data-solid />
                <p className={`type-subhead ${styles.claim}`} style={foot(claimFoot(i))} data-text>
                  <Link href={`/work/${work.slug}`}>
                    <span className={styles.end} data-end="claim">{claim.short}</span>
                  </Link>
                </p>
                <p className={`type-small ${styles.limit}`} style={foot(claimFoot(i))} data-text>
                  {from && <span className="font-medium text-ink">{from}. </span>}
                  {claim.limit && <span className="sr-only">What this does not show: </span>}
                  {note}
                </p>
                <ul className={styles.sources} data-solid>
                  {sources.map((s, n) => {
                    const [folder, file] = splitRef(s.ref);
                    return (
                      <li key={s.id} data-source={n} style={foot(sourceFoot(i, n))}>
                        <a href={s.url} className={styles.source}>
                          <span className={`type-small ${styles.end} ${styles.title}`} data-end="source">{s.title}</span>{" "}
                          <code className={styles.ref}><span className={styles.folder}>{folder}</span>{file}</code>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>
          <HeroThreads />
        </div>
      </Container>
    </section>
  );
}
