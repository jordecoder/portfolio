import Link from "next/link";
import { profile } from "@/content/profile";
import { work } from "@/content/work";
import { Container } from "@/components/ui/container";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { CommandMenu } from "./command-menu";
import { HeaderLinks } from "./header-links";

/* Only what the menu searches. The case studies themselves stay out of the browser bundle. */
const projects = work.map(({ slug, title, summary, stack }) => ({ slug, title, summary, stack }));

/** On a phone the name and links run at 75 to 80% width, so the whole navigation fits without a menu button. */
export function SiteHeader() {
  return (
    <header data-shell className="sticky top-0 z-40 border-b border-rule bg-page">
      <Container className="flex h-14 items-center md:h-15">
        <Link
          href="/"
          className="mr-auto flex h-full items-center text-[1.0625rem] font-[650] tracking-[-0.01em] whitespace-nowrap text-ink max-sm:font-stretch-75% sm:font-stretch-112%"
        >
          {profile.name}
        </Link>
        <nav aria-label="Main" className="h-full">
          <HeaderLinks />
        </nav>
        <CommandMenu projects={projects} />
        <ThemeToggle className="-mr-3 max-[359px]:hidden" />
      </Container>
    </header>
  );
}
