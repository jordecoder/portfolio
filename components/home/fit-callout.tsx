import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function FitCallout() {
  return (
    <Container className="pb-16 md:pb-24">
      <div data-reveal data-hue="internsearch" className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-[18px] bg-tint p-6 md:p-10">
        <div>
          <h2 className="type-heading">Hiring? Check the fit</h2>
          <p className="mt-2 max-w-[52ch] text-ink-2">Paste a job description and see which requirements my work covers.</p>
        </div>
        <LinkButton href="/fit">Check a job</LinkButton>
      </div>
    </Container>
  );
}
