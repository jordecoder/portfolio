import Link from "next/link";
import { profile } from "@/content/profile";
import { Container } from "@/components/ui/container";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { HeaderLinks } from "./header-links";

export function SiteHeader() {
  return (
    <header data-shell="header" className="sticky top-0 z-40 bg-page">
      <Container className="flex h-14 items-center md:h-15">
        <Link
          href="/"
          className="mr-auto flex h-full items-center text-[1.0625rem] font-[650] tracking-[-0.01em] whitespace-nowrap text-ink font-stretch-112%"
        >
          {profile.name}
        </Link>
        <nav aria-label="Main" className="h-full">
          <HeaderLinks />
        </nav>
        <ThemeToggle className="-mr-3 md:ml-1" />
      </Container>
    </header>
  );
}
