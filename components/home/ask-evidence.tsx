import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { AskEvidenceDemo } from "./ask-evidence-demo";

export function AskEvidence() {
  return (
    <div data-hue="agentic-rag">
    <Section
      id="ask"
      title="Ask the evidence"
      intro={
        <p>
          This searches the claims on this site by keyword. There is no model behind it, so it can only quote. It follows the stages of{" "}
          <TextLink href="/work/agentic-rag" tone="evidence">my agentic RAG work</TextLink>, including the one that says no.
        </p>
      }
    >
      <AskEvidenceDemo />
    </Section>
    </div>
  );
}
