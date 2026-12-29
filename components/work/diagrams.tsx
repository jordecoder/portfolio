import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/components/ui/cx";
import styles from "./diagrams.module.css";

const at = (x: number, w?: number) => ({ "--x": `${x}%`, "--w": w === undefined ? undefined : `${w}%` }) as CSSProperties;

/** Sentinel: who decides, who acts, and which parts I built. */
export function SentinelParts({ className }: { className?: string }) {
  const steps: { name: string; mine?: boolean; words: string }[] = [
    { name: "Propose", words: "A language model reads the evidence and suggests a repair." },
    { name: "Decide", mine: true, words: "The Guard answers allow, reject or escalate." },
    { name: "Carry out", words: "The repair runs only once it is allowed." },
    { name: "Check", words: "Has the service actually recovered?" },
  ];
  return (
    <figure className={className}>
      <div className={styles.parts}>
        <ol className={styles.steps}>
          {steps.map((s) => (
            <Part key={s.name} as="li" {...s} />
          ))}
        </ol>
        <Part name="Approval service" mine words="Records a person's answer when one is needed." className={styles.approval} />
        <Part name="Analytics dashboard" mine words="A read-only view of incidents, decisions and recoveries." className={styles.dashboard} />
      </div>
      <figcaption className="type-small mt-4 text-ink-2">The filled parts are mine.</figcaption>
    </figure>
  );
}

function Part({ as: Tag = "div", name, words, mine, className }: { as?: "div" | "li"; name: string; words: string; mine?: boolean; className?: string }) {
  return (
    <Tag className={cx(styles.part, mine && styles.mine, className)}>
      <p className="type-subhead">
        {name}
        {mine && <span className="sr-only"> (my part)</span>}
      </p>
      <p className="type-small mt-1">{words}</p>
    </Tag>
  );
}

/** Retrieval: five separate jobs, and the one that can say no. */
export function RetrievalStages({ className }: { className?: string }) {
  const stages: { name: string; words: string; otherwise?: string }[] = [
    { name: "Rewrite", words: "Turn the question into a better search." },
    { name: "Retrieve", words: "Pull passages from the approved documents." },
    { name: "Filter", words: "Drop the weak matches." },
    {
      name: "Check",
      words: "Is there enough left to answer?",
      otherwise: "If not, refine the search, or give a limited answer that says what is missing.",
    },
    { name: "Write", words: "Only now write the report." },
  ];
  return (
    <ol className={cx(styles.stages, className)}>
      {stages.map((s) => (
        <li key={s.name} data-gate={s.otherwise ? "" : undefined}>
          <p className="type-subhead">{s.name}</p>
          <p className="type-small mt-1 text-ink-2">{s.words}</p>
          {s.otherwise && <p className={cx("type-small", styles.otherwise)}>{s.otherwise}</p>}
        </li>
      ))}
    </ol>
  );
}

/** Robot: the two ways the motors stop. A drawing of the design, not a recording. */
export function CommandExpiry({ className }: { className?: string }) {
  return (
    <figure className={cx(styles.robot, className)}>
      <div className={styles.lanes}>
        <Lane title="If the commands go quiet" words="Each command expires after one second by default. With no new one, the motors stop.">
          {[0, 9, 18, 27, 36, 45].map((x) => <span key={x} className={styles.tick} style={at(x)} />)}
          <span className={styles.motor}><span className={styles.running} style={at(75)} /></span>
          <span className={styles.second} style={at(45, 30)} />
          <span className={cx("type-fine", styles.note)} style={at(45, 30)}>1 second</span>
        </Lane>
        <Lane title="If an urgent stop arrives" words="It skips the queue and cancels every command sent before it.">
          {[0, 9, 18, 27, 36].map((x) => <span key={x} className={styles.tick} style={at(x)} />)}
          <span className={styles.tick} data-stop="" style={at(42)} />
          <span className={styles.motor}><span className={styles.running} style={at(42)} /></span>
          <span className={cx("type-fine", styles.note)} data-near="" style={at(42)}>Urgent stop</span>
        </Lane>
      </div>
      <figcaption className="type-small mt-4 text-balance text-ink-2">
        Marks on top are commands, the bar is the motors running. Drawn from the design, not from a recording.
      </figcaption>
    </figure>
  );
}

function Lane({ title, words, children }: { title: string; words: string; children: ReactNode }) {
  return (
    <div>
      <p className="type-small font-semibold">{title}</p>
      <p className="type-small text-ink-2">{words}</p>
      <div aria-hidden="true" className={styles.time}>{children}</div>
    </div>
  );
}
