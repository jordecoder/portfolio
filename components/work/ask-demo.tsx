"use client";

import { useRef, useState, type FormEvent } from "react";
import { ClaimItem } from "@/components/evidence/claim";
import { Button } from "@/components/ui/button";
import { cx } from "@/components/ui/cx";
import { Panel } from "@/components/ui/panel";
import { TextLink } from "@/components/ui/text-link";
import { claims } from "@/content/claims";
import { profile } from "@/content/profile";
import { answer, type Answer } from "@/lib/search";

/** Two it can answer, one it can answer in part, one it declines. */
const examples = ["How do you test AI agents?", "Can you run a data pipeline every hour?", "Have you used Kubernetes?", "Have you managed a team of engineers?"] as const;

/** A small keyword version of the same stages: rewrite, retrieve, filter, check, then answer or decline. */
export function AskDemo() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<Answer>(() => answer(examples[0]));
  const [empty, setEmpty] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  function ask(question: string) {
    setEmpty(false);
    setResult(answer(question));
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    const question = text.trim();
    if (question) return ask(question);
    setEmpty(true);
    input.current?.focus();
  }

  return (
    <Panel>
      <form onSubmit={submit} data-needs-js noValidate>
        <label htmlFor="ask-question" className="block font-medium">Ask about my work. It answers only when it finds enough evidence.</label>
        <div className="mt-3 flex max-w-[44rem] gap-3">
          <input
            ref={input}
            id="ask-question"
            type="text"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setEmpty(false);
            }}
            maxLength={200}
            autoComplete="off"
            enterKeyHint="search"
            aria-invalid={empty || undefined}
            aria-describedby={empty ? "ask-empty" : undefined}
            className="type-body h-12 min-w-0 flex-1 rounded-full border border-control bg-page px-5 text-ink"
          />
          <Button type="submit" className="h-12 px-6">Ask</Button>
        </div>
        {empty ? <p id="ask-empty" role="alert" className="type-small mt-2">Type a question first, or pick one below.</p> : null}
        <ul aria-label="Example questions" className="mt-4 flex flex-wrap gap-2">
          {examples.map((question) => {
            const current = result.question === question;
            return (
              <li key={question}>
                <button
                  type="button"
                  aria-pressed={current}
                  onClick={() => {
                    setText(question);
                    ask(question);
                  }}
                  className={cx("press type-small min-h-11 rounded-full px-4 py-2 text-left", current ? "bg-trace text-on-trace" : "bg-tint-2 text-trace fine-hover:bg-tone-1")}
                >
                  {question}
                </button>
              </li>
            );
          })}
        </ul>
      </form>

      <div key={result.question} className="swap-in mt-10">
        <div role="status"><Verdict result={result} /></div>
        {result.kept.length > 0 ? (
          <ul className="mt-6 grid gap-x-12 gap-y-8 lg:grid-cols-2">
            {result.kept.slice(0, 4).map(({ claim }) => <li key={claim.id}><ClaimItem id={claim.id} /></li>)}
          </ul>
        ) : null}
      </div>
    </Panel>
  );
}

function Verdict({ result: { kept, retrieved } }: { result: Answer }) {
  const found = `Searched ${claims.length} results, ${retrieved.length} came close, ${kept.length} ${kept.length === 1 ? "was" : "were"} strong enough.`;
  return (
    <>
      <p className="type-heading">{kept.length > 0 ? "Yes, here is the evidence" : "Not enough evidence to answer"}</p>
      <p className="mt-2 text-ink-2">
        {found} {kept.length === 0 ? <>You can <TextLink href={`mailto:${profile.email}`}>email me</TextLink> and ask.</> : null}
      </p>
    </>
  );
}
