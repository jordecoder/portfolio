import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/components/ui/cx";
import styles from "./diagrams.module.css";

type Step = { name: string; words: string; key?: boolean };

/** Steps in order, left to right or top to bottom. The one that matters most is filled. */
function Steps({ steps, note }: { steps: readonly Step[]; note?: string }) {
  return (
    <figure>
      <ol className={styles.steps} style={{ "--count-of": steps.length } as CSSProperties}>
        {steps.map((s, i) => (
          <li key={s.name} className={cx(styles.step, s.key && styles.key)}>
            <p className="type-subhead"><span className={styles.number}>{i + 1}</span>{s.name}</p>
            <p className="type-small mt-1.5">{s.words}</p>
          </li>
        ))}
      </ol>
      {note ? <figcaption className="type-small mt-3 text-ink-2">{note}</figcaption> : null}
    </figure>
  );
}

export function SentinelParts() {
  return (
    <Steps
      note="I built the filled step, the approval service behind it and the dashboard."
      steps={[
        { name: "Propose", words: "A language model suggests a repair." },
        { name: "Decide", words: "The Guard allows it, rejects it or asks a person.", key: true },
        { name: "Carry out", words: "The repair runs only if it is allowed." },
        { name: "Check", words: "Has the service recovered?" },
      ]}
    />
  );
}

export function RetrievalStages() {
  return (
    <Steps
      steps={[
        { name: "Rewrite", words: "Turn the question into a better search." },
        { name: "Retrieve", words: "Pull passages from the documents." },
        { name: "Filter", words: "Drop the weak matches." },
        { name: "Check", words: "Enough left? If not, search again or say what is missing.", key: true },
        { name: "Write", words: "Only now write the report." },
      ]}
    />
  );
}

const at = (x: number, w?: number) => ({ "--x": `${x}%`, "--w": w === undefined ? undefined : `${w}%` }) as CSSProperties;

/** Robot: the two ways the motors stop. Commands on top, motors underneath, time running left to right. */
export function CommandExpiry() {
  return (
    <figure className={styles.lanes}>
      <Lane title="If commands stop arriving" words="Each one expires after a second, so the motors stop.">
        {[0, 9, 18, 27, 36, 45].map((x) => <span key={x} className={styles.tick} style={at(x)} />)}
        <span className={styles.motor}><span className={styles.running} style={at(75)} /></span>
        <span className={cx("type-fine", styles.note)} style={at(45, 30)}>1 second</span>
      </Lane>
      <Lane title="If an urgent stop arrives" words="It skips the queue and cancels every earlier command.">
        {[0, 9, 18, 27, 36].map((x) => <span key={x} className={styles.tick} style={at(x)} />)}
        <span className={styles.tick} data-stop="" style={at(42)} />
        <span className={styles.motor}><span className={styles.running} style={at(42)} /></span>
        <span className={cx("type-fine", styles.note)} data-near="" style={at(42)}>Urgent stop</span>
      </Lane>
    </figure>
  );
}

function Lane({ title, words, children }: { title: string; words: string; children: ReactNode }) {
  return (
    <div className="rounded-[14px] bg-tint p-5 md:p-6">
      <p className="type-subhead">{title}</p>
      <p className="type-small mt-1 text-ink-2">{words}</p>
      <div aria-hidden="true" className={styles.time}>{children}</div>
    </div>
  );
}
