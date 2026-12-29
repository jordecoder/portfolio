import type { ReactNode } from "react";
import { Container } from "./container";
import { cx } from "./cx";

/** Owns all outer vertical padding, so sections never set their own top or bottom margin. */
export function Section({
  id,
  title,
  intro,
  className,
  children,
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cx("-scroll-mt-4 py-12 md:py-16 lg:py-20", className)}>
      <Container>
        <h2 id={`${id}-title`} data-reveal="words" className="type-title">
          {title}
        </h2>
        {intro ? <div className="type-lead mt-3 max-w-[56ch] text-ink-2">{intro}</div> : null}
        <div className="mt-8 md:mt-10">{children}</div>
      </Container>
    </section>
  );
}

/** The h1 of the plain pages. The home page and the case studies have their own. */
export function PageHeader({ title, lead, children }: { title: string; lead?: ReactNode; children?: ReactNode }) {
  return (
    <div className="pt-12 pb-8 md:pt-20 md:pb-10">
      <Container>
        <h1 className="type-title max-w-[22ch]">{title}</h1>
        {lead ? <div className="type-lead mt-4 max-w-[56ch] text-ink-2">{lead}</div> : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </Container>
    </div>
  );
}
