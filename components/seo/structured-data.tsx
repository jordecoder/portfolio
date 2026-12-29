import { profile, siteUrl } from "@/content/profile";
import { education, skills } from "@/content/resume";

/** The degree in progress comes first in content/resume.ts; the rest are finished. */
const [current, ...finished] = education;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: profile.name,
  url: siteUrl,
  description: profile.headline,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressCountry: "SG", addressLocality: profile.location },
  sameAs: [profile.github, profile.linkedin],
  affiliation: current.school.split(" and ").map((name) => ({ "@type": "CollegeOrUniversity", name })),
  alumniOf: finished.map((e) => ({ "@type": "EducationalOrganization", name: e.school })),
  knowsAbout: skills.flatMap((s) => s.items),
};

/** One JSON-LD Person for the whole site. Escapes "<" so no value can close the script tag. */
export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
    />
  );
}
