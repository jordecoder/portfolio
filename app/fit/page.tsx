import type { Metadata } from "next";
import { JobFit } from "@/components/fit/job-fit";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Job fit",
  description: "Paste a job description and see which requirements my work covers. It runs in your browser.",
  alternates: { canonical: "/fit" },
};

export default function FitPage() {
  return (
    <>
      <PageHeader
        title="Does the job fit?"
        lead={<p>Paste a job description. It matches each requirement to my work by keyword, and shows the gaps too.</p>}
      />
      <Container className="pb-16 md:pb-24 lg:pb-28">
        <JobFit />
      </Container>
    </>
  );
}
