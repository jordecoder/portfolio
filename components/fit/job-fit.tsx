"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { sourceById } from "@/content/sources";
import { matchRequirements, readJob, type FitRow as Row, type FitStatus } from "@/lib/search";
import { FitKey, fitStatuses } from "./fit-key";
import { FitRow } from "./fit-row";
import { sampleJob } from "./sample-job";

type Result = { rows: readonly Row[]; leftOut: readonly string[]; cut: boolean };

/** This tab only. It is never sent, and it goes when the tab closes. */
const STORE = "job-fit";

function check(text: string): Result {
  const { leftOut, cut } = readJob(text);
  return { rows: matchRequirements(text), leftOut, cut };
}

export function JobFit() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<Result>();
  const [problem, setProblem] = useState<"empty" | "nothing">();
  const area = useRef<HTMLTextAreaElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  // Coming back from another page finds the text and the result where they were.
  useEffect(() => {
    const saved = readStore();
    if (!saved) return;
    setText(saved);
    const again = check(saved);
    if (again.rows.length > 0) setResult(again);
  }, []);

  function run(value: string) {
    if (!value.trim()) {
      setProblem("empty");
      area.current?.focus();
      return;
    }
    const next = check(value);
    writeStore(value);
    if (next.rows.length === 0) {
      setProblem("nothing");
      setResult(undefined);
      area.current?.focus();
      return;
    }
    setProblem(undefined);
    setResult(next);
    // The result sits below a tall text box, so take the reader to it.
    requestAnimationFrame(() => {
      heading.current?.scrollIntoView({ block: "start" });
      heading.current?.focus({ preventScroll: true });
    });
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    run(text);
  }

  function clear() {
    setText("");
    setResult(undefined);
    setProblem(undefined);
    writeStore("");
    area.current?.focus();
  }

  const counts = result && (Object.fromEntries(fitStatuses.map(({ id }) => [id, result.rows.filter((r) => r.status === id).length])) as Record<FitStatus, number>);

  return (
    <>
      <noscript>
        <p className="mb-8 max-w-[65ch]">This page reads the text in your browser, so it needs JavaScript.</p>
      </noscript>
      <form onSubmit={submit} noValidate data-needs-js>
        <label htmlFor="job-text" className="type-small block font-medium">Job description</label>
        <textarea
          ref={area}
          id="job-text"
          rows={11}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setProblem(undefined);
          }}
          spellCheck={false}
          aria-invalid={problem ? true : undefined}
          aria-describedby={problem ? "job-problem job-privacy" : "job-privacy"}
          className="type-body mt-2 block w-full resize-y rounded-[6px] border border-control bg-page px-4 py-3 text-ink"
        />
        {problem ? (
          <p id="job-problem" role="alert" className="mt-3 max-w-[65ch]">
            {problem === "empty"
              ? "Paste a job description first, or use the sample advert."
              : "Nothing in that text reads as a requirement. The search looks for named skills and phrases such as “experience with”, so try pasting the requirements section."}
          </p>
        ) : null}
        <p id="job-privacy" className="type-small mt-3 max-w-[65ch] text-ink-2">
          The text stays in this browser tab. It is never sent anywhere, and it goes when you close the tab.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button type="submit">Check the requirements</Button>
          <Button
            look="line"
            onClick={() => {
              setText(sampleJob);
              run(sampleJob);
            }}
          >
            Use a sample advert
          </Button>
          {text ? <Button look="quiet" onClick={clear}>Clear</Button> : null}
        </div>
      </form>

      <div className="mt-16 md:mt-24">
        <h2 ref={heading} tabIndex={-1} className="type-heading outline-none">
          {result ? `${result.rows.length} ${result.rows.length === 1 ? "requirement" : "requirements"} read` : "How to read the result"}
        </h2>
        <div className="mt-8">
          <FitKey counts={counts} inPart={result?.rows.filter((r) => r.partial).length} />
        </div>
      </div>

      {result ? <Results result={result} /> : null}
    </>
  );
}

function Results({ result: { rows, leftOut, cut } }: { result: Result }) {
  return (
    <>
      <div className="type-small mt-12 grid max-w-[65ch] gap-y-2 text-ink-2">
        <p>Words in bold are what the search looked for. Source links open in a new tab, so your text stays here.</p>
        {cut ? <p>That was a long text. Only the first part was read, up to 60 requirements.</p> : null}
      </div>

      {fitStatuses.map(({ id, label }) => {
        const group = rows.filter((r) => r.status === id);
        if (group.length === 0) return null;
        return (
          <section key={id} aria-labelledby={`fit-${id}`} className="mt-12 md:mt-16">
            <h3 id={`fit-${id}`} className="type-subhead mb-4">{label}</h3>
            <ul className="border-b border-rule">
              {group.map((row) => <FitRow key={row.requirement} row={row} />)}
            </ul>
          </section>
        );
      })}

      <div className="mt-12 grid gap-y-8 md:mt-16 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-5">
          <h3 className="type-subhead">What this does not show</h3>
          <p className="mt-3 max-w-[60ch]">
            It matches words, not meaning. It can miss a skill the advert puts another way, and it can&apos;t judge depth. Read it as a list of what to open and what to ask me.
          </p>
          <CopyResult rows={rows} />
        </div>
        {leftOut.length > 0 ? (
          <details className="lg:col-span-6 lg:col-start-7">
            <summary className="type-small flex min-h-11 items-center font-medium underline underline-offset-4">
              {leftOut.length === 1 ? "One line" : `${leftOut.length} lines`} it didn&apos;t read as a requirement
            </summary>
            <ul className="type-small mt-2 grid max-w-[65ch] gap-y-1.5 text-ink-2 [overflow-wrap:anywhere]">
              {leftOut.map((line, i) => <li key={i}>{line}</li>)}
            </ul>
          </details>
        ) : null}
      </div>
    </>
  );
}

/** The page has no address to share, because the text stays private. This is the way to pass the result on. */
function CopyResult({ rows }: { rows: readonly Row[] }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(asText(rows));
      setState("copied");
    } catch {
      setState("failed");
    }
  }
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
      <Button look="line" onClick={copy}>Copy the result as text</Button>
      <p role="status" className="type-small">{state === "copied" ? "Copied" : state === "failed" ? "The browser didn’t allow it" : ""}</p>
    </div>
  );
}

function asText(rows: readonly Row[]): string {
  return fitStatuses
    .map(({ id, label }) => {
      const group = rows.filter((r) => r.status === id);
      if (group.length === 0) return "";
      const body = group.map((row) =>
        [
          `- ${row.requirement}`,
          ...row.matches.flatMap(({ claim }) => [
            `  ${claim.text}`,
            ...claim.sources.map((s) => sourceById[s]).map((s) => ("url" in s ? `    ${s.title}: ${s.url}` : `    ${s.title}`)),
            ...(claim.limit ? [`    What this does not show: ${claim.limit}`] : []),
          ]),
          ...(row.skills.length > 0 ? [`  No public link: ${row.skills.join(", ")}`] : []),
          ...(row.missing.length > 0 ? [`  No match found: ${row.missing.join(", ")}`] : []),
        ].join("\n"),
      );
      return `${label}\n${body.join("\n")}`;
    })
    .filter(Boolean)
    .join("\n\n");
}

/* Private windows can refuse storage. The page works without it. */
function readStore(): string {
  try {
    return sessionStorage.getItem(STORE) ?? "";
  } catch {
    return "";
  }
}
function writeStore(value: string) {
  try {
    if (value) sessionStorage.setItem(STORE, value);
    else sessionStorage.removeItem(STORE);
  } catch {
    // Nothing to do: the text is still on the page.
  }
}
