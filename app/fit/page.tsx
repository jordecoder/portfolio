import type { Metadata } from "next";
import { JobFit } from "@/components/fit/job-fit";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Job fit",
  description: "Paste a job description and see which requirements have evidence, which have no public link and which have no match. It runs in your browser.",
  alternates: { canonical: "/fit" },
};

export default function FitPage() {
  return (
    <>
      <PageHeader
        title="Check a job against the evidence"
        lead={<p>Paste a job description. Each requirement is matched by keyword to the claims on this site, and the gaps are shown as plainly as the matches.</p>}
      />
      <Container className="pb-16 md:pb-24 lg:pb-28">
        <JobFit />
      </Container>
    </>
  );
}
