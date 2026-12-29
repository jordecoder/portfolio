import type { Metadata } from "next";
import { HeroMap } from "@/components/home/hero-map";
import { SelectedWork } from "@/components/home/selected-work";
import { AskEvidence } from "@/components/home/ask-evidence";
import { Repositories } from "@/components/home/repositories";
import { Experience } from "@/components/home/experience";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <HeroMap />
      <SelectedWork />
      <AskEvidence />
      <Repositories />
      <Experience />
    </>
  );
}
