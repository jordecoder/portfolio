import type { ReactNode } from "react";
import { Container } from "./container";
import { cx } from "./cx";

/**
 * Owns all outer vertical padding, so sections never set their own top or bottom margin.
 * The negative scroll margin takes that padding back on anchor jumps: the heading lands just below the header.
 */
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
    <section id={id} aria-labelledby={`${id}-title`} className={cx("-scroll-mt-14 py-16 md:-scroll-mt-18 md:py-24 lg:-scroll-mt-22 lg:py-28", className)}>
      <Container>
        <h2 id={`${id}-title`} className="type-heading">
          {title}
        </h2>
        {intro ? <div className="type-lead mt-4 max-w-[60ch] text-ink-2">{intro}</div> : null}
        <div className="mt-8 md:mt-12">{children}</div>
      </Container>
    </section>
  );
}

/** The h1 of every page except the home page, whose h1 belongs to the hero. */
export function PageHeader({
  title,
  lead,
  solid = false,
  children,
}: {
  title: string;
  lead?: ReactNode;
  /** Sets the title on a full-width block of the project's colour, with the children below it. */
  solid?: boolean;
  children?: ReactNode;
}) {
  if (solid) {
    return (
      <>
        <div data-solid className="pt-14 pb-10 md:pt-24 md:pb-14">
          <Container>
            <h1 className="type-title max-w-[22ch]">{title}</h1>
            {lead ? <div className="type-lead mt-5 max-w-[60ch]">{lead}</div> : null}
          </Container>
        </div>
        {children ? <Container className="pt-8 pb-8 md:pb-12">{children}</Container> : null}
      </>
    );
  }
  return (
    <div className="pt-12 pb-8 md:pt-20 md:pb-12">
      <Container>
        <h1 className="type-title max-w-[22ch]">{title}</h1>
        {lead ? <div className="type-lead mt-6 max-w-[60ch] text-ink-2">{lead}</div> : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </div>
  );
}
