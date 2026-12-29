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
    "I'm a Computing Science undergraduate in Singapore. Each claim here opens the commit, pull request or document behind it. Where nothing is public, it says so.",
  graduation: "April 2028",
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
