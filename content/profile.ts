/**
 * What is public. Anything marked `false` is kept off every page, the PDF,
 * /resume.json and /llms.txt. Flip a flag to publish it.
 */
export const disclosure = {
  phone: false,
  gpa: true,
} as const;

export const profile = {
  name: "Jordan Goh",
  role: "Data and AI engineer in training",
  location: "Singapore",
  email: "jordangohjk@gmail.com",
  github: "https://github.com/jordecoder",
  githubUser: "jordecoder",
  linkedin: "https://linkedin.com/in/jordangohjk",
  headline: "I build data and AI systems that show their work.",
  intro:
    "I'm a Computing Science undergraduate in Singapore. I work on data pipelines, AI agents and the tests that check them.",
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
