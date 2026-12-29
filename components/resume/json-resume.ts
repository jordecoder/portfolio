import { claimById } from "@/content/claims";
import { profile } from "@/content/profile";
import { education, projects, roles, skills, type Bullet } from "@/content/resume";
import { sourceById } from "@/content/sources";
import { proofFor } from "./proof";
import { absolute, publicSite } from "./site-address";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Apr 2020 to Apr 2023" gives ["2020-04", "2023-04"]. */
function monthsIn(text: string): string[] {
  return [...text.matchAll(/([A-Z][a-z]{2})[a-z]* (\d{4})/g)].map(
    ([, month = "", year = ""]) => `${year}-${String(MONTHS.indexOf(month) + 1).padStart(2, "0")}`,
  );
}

/** Someone still in a role has no end date. */
const endDate = (end: string) => (end === "present" ? undefined : end);

/**
 * JSON Resume allows extra fields. This one keeps each line's evidence and limit beside it,
 * in the same order as `highlights`.
 */
function evidence(bullets: readonly Bullet[]) {
  return bullets.map((bullet) => {
    const claim = bullet.claim ? claimById[bullet.claim] : undefined;
    if (!claim) return { highlight: bullet.text };
    const open = claim.sources.map((id) => sourceById[id]).filter((source) => source.url);
    if (open.length === 0) return { highlight: bullet.text, publicLink: false };
    return {
      highlight: bullet.text,
      publicLink: true,
      sources: open.map(({ title, url, ref, date }) => ({ title, url, ref, date })),
      limit: claim.limit,
    };
  });
}

function study(award: string) {
  const [studyType = award, area] = award.split(" in ");
  return { studyType, area };
}

export function jsonResume() {
  return {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: profile.name,
      label: profile.role,
      email: profile.email,
      url: publicSite,
      summary: profile.intro,
      location: { city: profile.location, countryCode: "SG" },
      profiles: [
        { network: "GitHub", username: profile.githubUser, url: profile.github },
        { network: "LinkedIn", username: profile.linkedin.split("/").pop(), url: profile.linkedin },
      ],
    },
    work: roles.map((role) => ({
      name: role.org,
      position: role.title,
      startDate: role.start,
      endDate: endDate(role.end),
      highlights: role.bullets.map((bullet) => bullet.text),
      evidence: evidence(role.bullets),
    })),
    education: education.map((entry) => {
      const months = monthsIn(entry.dates);
      return {
        institution: entry.school,
        ...study(entry.award),
        startDate: months.length > 1 ? months[0] : undefined,
        endDate: months.at(-1),
        score: entry.note?.replace("GPA ", ""),
      };
    }),
    projects: projects.map((project) => {
      const proof = proofFor[project.id];
      return {
        name: project.title,
        startDate: project.start,
        endDate: endDate(project.end),
        url: (project.href && absolute(project.href)) ?? (proof && sourceById[proof].url),
        keywords: project.stack.split(", "),
        highlights: project.bullets.map((bullet) => bullet.text),
        evidence: evidence(project.bullets),
      };
    }),
    skills: skills.map((group) => ({ name: group.group, keywords: group.items })),
    meta: { version: "v1.0.0", canonical: absolute("/resume.json") },
  };
}
