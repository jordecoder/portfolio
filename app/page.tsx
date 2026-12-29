import type { Metadata } from "next";
import { Experience } from "@/components/home/experience";
import { FitCallout } from "@/components/home/fit-callout";
import { Hero } from "@/components/home/hero";
import { Repositories } from "@/components/home/repositories";
import { SelectedWork } from "@/components/home/selected-work";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Built to be scanned: who and what along the top, then one name after another down the left edge. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Experience />
      <Repositories />
      <FitCallout />
    </>
  );
}
