export const profile = {
  name: "Jordan Goh",
  role: "DevOps and AI engineer in training",
  location: "Singapore",
  email: "jordangohjk@gmail.com",
  github: "https://github.com/jordecoder",
  githubUser: "jordecoder",
  linkedin: "https://linkedin.com/in/jordangohjk",
  headline: "DevOps and AI engineering",
  tagline: "I build AI systems and keep them running.",
  intro:
    "I build AI systems and keep them running: agents, Kubernetes recovery, cloud design and automated pipelines. I'm a Computing Science undergraduate in Singapore.",
  graduation: "April 2028",
} as const;

/** The four things to know first, under the introduction. */
export const atAGlance = [
  { label: "Studying", value: "Computing Science", detail: "SIT and University of Glasgow, graduating April 2028" },
  { label: "Latest internship", value: "AI Engineer Intern", detail: "SIT-NVIDIA AI Centre, 2026" },
  { label: "Award", value: "2nd place", detail: "Dell Innovate Award 2026, with Sentinel" },
  { label: "Open source", value: "Merged into OpenQuake", detail: "Earthquake risk engine, November 2026" },
] as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
