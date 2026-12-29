import { lenses, projects, roles, skills, type Bullet, type Lens, type Project } from "@/content/resume";

/** The lens in the address, or "data" when there is none or it isn't one of ours. */
export function readLens(value: string | string[] | undefined): Lens {
  const found = lenses.find((lens) => lens.id === value);
  return found ? found.id : "data";
}

export function lensHref(lens: Lens): string {
  return lens === "data" ? "/resume" : `/resume?lens=${lens}`;
}

/** Each lens has its own PDF, made from the page in that lens. */
export function lensPdf(lens: Lens): string {
  return lens === "data" ? "/jordan-goh-resume.pdf" : `/jordan-goh-resume-${lens}.pdf`;
}

export function lensLabel(lens: Lens): string {
  return lenses.find((entry) => entry.id === lens)?.label ?? "";
}

/** Work leads with employers. The software lens leads with projects, where the code can be read. */
export const sectionOrder: Record<Lens, readonly ("experience" | "projects")[]> = {
  data: ["experience", "projects"],
  ai: ["experience", "projects"],
  software: ["projects", "experience"],
};

const NOT_LISTED = 99;

/** A lens listed first on a line matters most to that line. */
function rank(list: readonly Lens[], lens: Lens): number {
  const at = list.indexOf(lens);
  return at === -1 ? NOT_LISTED : at;
}

function speaksTo(bullet: Bullet, lens: Lens): boolean {
  return bullet.lens.includes(lens);
}

export type Line = { id: string; bullet: Bullet; strong: boolean };

/** Lines for this reader first, each group in its written order. Every line stays, with the same id in every lens. */
export function orderLines(owner: string, bullets: readonly Bullet[], lens: Lens): Line[] {
  const lines = bullets.map((bullet, place) => ({ id: `${owner}-${place}`, bullet, strong: speaksTo(bullet, lens) }));
  return [...lines.filter((line) => line.strong), ...lines.filter((line) => !line.strong)];
}

function projectRank(project: Project, lens: Lens): number {
  return Math.min(...project.bullets.map((b) => rank(b.lens, lens)));
}

function projectWeight(project: Project, lens: Lens): number {
  return project.bullets.filter((b) => speaksTo(b, lens)).length;
}

export function orderProjects(lens: Lens): Project[] {
  return [...projects].sort(
    (a, b) => projectRank(a, lens) - projectRank(b, lens) || projectWeight(b, lens) - projectWeight(a, lens),
  );
}

export function orderSkills(lens: Lens) {
  return [...skills].sort((a, b) => rank(a.lens, lens) - rank(b.lens, lens));
}

/** Roles keep their date order in every lens. A résumé with its jobs out of order reads as a mistake. */
export const rolesInOrder = roles;
