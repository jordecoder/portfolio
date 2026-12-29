import { ViewTransition } from "react";
import { Stage } from "@/components/motion/stage";
import type { WorkSlug } from "@/content/claims";
import { art } from "./art";
import styles from "./art.module.css";

/** A project's picture. It carries the same name in the list and on the project's page, so one becomes the other. */
export function Tile({ slug, onArrival }: { slug: WorkSlug; onArrival?: boolean }) {
  const Art = art[slug];
  return (
    <ViewTransition name={`tile-${slug}`} share="morph" default="none">
      <div>
        <Stage onArrival={onArrival} className={styles.tile}><Art /></Stage>
      </div>
    </ViewTransition>
  );
}
