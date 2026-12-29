"use client";

import { useRef, useState, type FormEvent } from "react";
import { ClaimDisclosure } from "@/components/evidence/claim-disclosure";
import { Button } from "@/components/ui/button";
import { cx } from "@/components/ui/cx";
import { TextLink } from "@/components/ui/text-link";
import { profile } from "@/content/profile";
import { answer, type Answer } from "@/lib/search";
import { AskEvidenceStages, inWords } from "./ask-evidence-stages";

/** Two it can answer, one it can answer in part, two it declines. */
const examples = [
  "How do you test AI agents?",
  "Can you run a data pipeline every hour?",
  "How accurate is your RAG system?",
  "Do you know Java?",
  "Have you managed a team of engineers?",
] as const;

export function AskEvidenceDemo() {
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
    <>
      <form onSubmit={submit} data-needs-js noValidate>
        <label htmlFor="ask-question" className="type-small block font-medium">
          Your question
        </label>
        <div className="mt-2 flex max-w-[44rem] gap-3">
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
            className="type-body h-12 min-w-0 flex-1 rounded-[6px] border border-control bg-page px-3.5 text-ink"
          />
          <Button type="submit" className="h-12 px-6">Ask</Button>
        </div>
        {empty ? (
          <p id="ask-empty" role="alert" className="type-small mt-2">
            Type a question first, or pick one below.
          </p>
        ) : null}

        <p id="ask-examples" className="type-small mt-6 text-ink-2">Or try one of these</p>
        <ul aria-labelledby="ask-examples" className="mt-2 flex flex-wrap gap-2">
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
                  className={cx(
                    "press type-small min-h-11 rounded-[6px] border px-3.5 py-2 text-left hover:border-ink",
                    current ? "border-transparent bg-(--solid) text-[#fff]" : "border-control",
                  )}
                >
                  {question}
                </button>
              </li>
            );
          })}
        </ul>
      </form>

      <div className="mt-12 grid items-start gap-y-8 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-7">
          <h3 className="type-subhead max-w-[36ch] [overflow-wrap:anywhere]">{result.question}</h3>
          <div role="status" className="type-body mt-3 max-w-[60ch]">
            <Verdict result={result} />
          </div>
          {result.kept.length > 0 ? (
            <ul className="mt-2 divide-y divide-rule border-y border-rule">
              {result.kept.map(({ claim }, i) => (
                <li key={`${result.question} ${claim.id}`}>
                  <ClaimDisclosure claimId={claim.id} defaultOpen={i === 0} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <AskEvidenceStages result={result} className="lg:col-span-5" />
      </div>
    </>
  );
}

/** What the search can stand behind, and what it can't. Every sentence here is fixed; only the terms change. */
function Verdict({ result }: { result: Answer }) {
  const { kept, missing, listed, swapped, reason } = result;
  // Name a gap in the reader's words, not the search's.
  const typed = (term: string) => swapped.find((s) => s.to === term)?.from ?? term;
  const nowhere = missing.filter((term) => !listed.includes(term)).map(typed);
  const gaps = [
    listed.length > 0 && `${inWords(listed)} ${listed.length === 1 ? "is" : "are"} listed on this site, but nothing public shows ${listed.length === 1 ? "it" : "them"}.`,
    nowhere.length > 0 && `No claim covers ${inWords(nowhere, "or", true)}.`,
    reason === "no-terms" && "Every word in the question was too common to search for.",
    reason === "too-weak" && "The nearest claims cover too little of the question to quote.",
  ].filter(Boolean);
  const verdict = kept.length === 0 ? "Not enough evidence, so no answer." : missing.length > 0 ? "Enough evidence for part of this." : "Enough evidence to answer.";

  return (
    <>
      <p className="type-lead [overflow-wrap:anywhere]">
        {verdict} {kept.length > 0 ? gaps.join(" ") : null}
      </p>
      {kept.length > 0 ? (
        <p className="type-small mt-3 text-ink-2">{kept.length === 1 ? "One claim, word for word" : `${kept.length} claims, word for word`}</p>
      ) : (
        <>
          {gaps.length > 0 ? <p className="mt-3 [overflow-wrap:anywhere]">{gaps.join(" ")}</p> : null}
          <p className="mt-3">
            Try naming a skill or a tool, or <TextLink href={`mailto:${profile.email}`}>email me</TextLink> and ask.
          </p>
        </>
      )}
    </>
  );
}
