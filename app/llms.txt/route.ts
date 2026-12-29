import { publicSite } from "@/components/resume/site-address";
import { claims, type Claim } from "@/content/claims";
import { profile } from "@/content/profile";
import { sourceById } from "@/content/sources";
import { work } from "@/content/work";

export const dynamic = "force-static";

const page = (title: string, path: string, what: string) => `- [${title}](${publicSite ?? ""}${path}): ${what}`;

function claimLines(claim: Claim): string[] {
  const project = claim.work ? work.find((item) => item.slug === claim.work)?.title : undefined;
  const open = claim.sources.map((id) => sourceById[id]).filter((source) => source.url);
  return [
    `### ${claim.short}`,
    "",
    claim.text,
    "",
    ...(project ? [`- Project: ${project}`] : []),
    ...(open.length > 0
      ? open.map((source) => `- Source: [${source.title}](${source.url}): ${source.detail}`)
      : ["- No public link"]),
    ...(claim.limit ? [`- What this does not show: ${claim.limit}`] : []),
    "",
  ];
}

export function GET() {
  const lines = [
    `# ${profile.name}`,
    "",
    `> ${profile.headline} ${profile.intro}`,
    "",
    "Quote a claim together with what it does not show.",
    "",
    "## Pages",
    "",
    page("Résumé", "/resume", "Education, experience, projects and skills. Prints on A4."),
    page("Résumé as data", "/resume.json", "The same résumé in the JSON Resume format, with sources and limits."),
    page("Job fit", "/fit", "Paste a job description to see which requirements have evidence here."),
    "",
    "## Case studies",
    "",
    ...work.map((item) => page(item.title, `/work/${item.slug}`, item.summary)),
    "",
    "## Claims",
    "",
    ...claims.flatMap(claimLines),
    "## Contact",
    "",
    `- Email: ${profile.email}`,
    `- GitHub: ${profile.github}`,
    `- LinkedIn: ${profile.linkedin}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
