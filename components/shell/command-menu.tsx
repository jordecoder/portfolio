"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { claims, type Claim } from "@/content/claims";
import { sourceById } from "@/content/sources";
import { searchClaims } from "@/lib/search";
import { cx } from "@/components/ui/cx";

export type MenuProject = { slug: string; title: string; summary: string; stack: readonly string[] };
type Item = { key: string; href: string; label: string; note?: string; absent?: boolean };
type Group = { name: string; items: Item[] };

const pages: (Item & { words: string })[] = [
  { key: "home", href: "/", label: "Home", words: "start claims" },
  { key: "work", href: "/#work", label: "Selected work", words: "projects case studies" },
  { key: "ask", href: "/#ask", label: "Ask the evidence", words: "question search" },
  { key: "repositories", href: "/#repositories", label: "Repositories and open source", words: "github code repos" },
  { key: "experience", href: "/#experience", label: "Experience and education", words: "jobs roles internships degree school" },
  { key: "resume", href: "/resume", label: "Résumé", words: "cv pdf print skills" },
  { key: "fit", href: "/fit", label: "Job fit", words: "job description requirements match" },
  { key: "contact", href: "/#contact", label: "Contact", words: "email linkedin" },
];

const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

function claimHref(claim: Claim): string {
  if (claim.work) return `/work/${claim.work}`;
  // Without a case study, a claim lives with the repositories if there is code to open, or under experience if not.
  return claim.sources.some((id) => sourceById[id].url) ? "/#repositories" : "/#experience";
}

/** The evidence search works on whole words. While someone is still typing, "teach" should already find "Teaching". */
function findClaims(query: string, hit: (text: string) => boolean): Claim[] {
  const ranked = searchClaims(query, 6).map((match) => match.claim);
  const partial = claims.filter((c) => !ranked.includes(c) && hit(`${c.text} ${c.short} ${c.skills.join(" ")}`));
  return [...ranked, ...partial].slice(0, 6);
}

function find(query: string, projects: readonly MenuProject[]): Group[] {
  const terms = plain(query).split(/\s+/).filter(Boolean);
  const hit = (text: string) => terms.every((term) => plain(text).includes(term));
  const titles = new Map(projects.map((p) => [p.slug, p.title]));
  const found = terms.length ? findClaims(query, hit) : [];
  return [
    { name: "Pages", items: pages.filter((p) => hit(`${p.label} ${p.words}`)) },
    {
      name: "Projects",
      items: projects
        .filter((p) => hit(`${p.title} ${p.summary} ${p.stack.join(" ")}`))
        .map((p) => ({ key: p.slug, href: `/work/${p.slug}`, label: p.title })),
    },
    {
      name: "Claims",
      items: found.map((c) => {
        const absent = !c.sources.some((id) => sourceById[id].url);
        return { key: c.id, href: claimHref(c), label: c.short, note: absent ? "No public link" : c.work && titles.get(c.work), absent };
      }),
    },
  ].filter((group) => group.items.length > 0);
}

const never = () => () => {};
const shortcut = () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K");

export function CommandMenu({ projects }: { projects: readonly MenuProject[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [visit, setVisit] = useState(0); // a new search box each time, never the last one's words
  const keys = useSyncExternalStore(never, shortcut, () => "Ctrl K");

  function show() {
    if (dialog.current?.open) return;
    dialog.current?.showModal();
    setOpen(true);
    setVisit((n) => n + 1);
  }

  useEffect(() => {
    function onKey(event: globalThis.KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.ctrlKey || event.metaKey) || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (dialog.current?.open) dialog.current.close();
      else show();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={show}
        data-needs-js
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
        className="press type-small inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-[6px] text-ink-2 hover:text-ink md:ml-2 md:px-3"
      >
        <Search aria-hidden="true" size={18} strokeWidth={1.75} />
        <span className="max-md:sr-only">Search</span>
        <kbd aria-hidden="true" className="type-fine min-w-12 rounded-[4px] border border-rule px-1.5 text-center font-sans max-lg:hidden">
          {keys}
        </kbd>
      </button>
      {/* A native modal dialog: the browser keeps focus inside, closes on Escape and gives focus back. */}
      <dialog
        ref={dialog}
        aria-label="Search"
        // The event arrives late, so a quick reopen can beat it. Ask the dialog instead of assuming.
        onClose={(event) => setOpen(event.currentTarget.open)}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-page p-0 text-ink backdrop:bg-scrim sm:mx-auto sm:mt-[12vh] sm:h-fit sm:max-w-[40rem] sm:rounded-[6px] sm:border sm:border-rule sm:shadow-2xl"
      >
        {open ? <Finder key={visit} projects={projects} onDone={() => dialog.current?.close()} /> : null}
      </dialog>
    </>
  );
}

function Finder({ projects, onDone }: { projects: readonly MenuProject[]; onDone: () => void }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const groups = useMemo(() => find(query, projects), [query, projects]);
  const count = groups.reduce((sum, group) => sum + group.items.length, 0);
  const optionId = (index: number) => `${id}-option-${index}`;

  useEffect(() => {
    document.getElementById(`${id}-option-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, id]);

  function onInputKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || count === 0) return;
    if (event.key === "ArrowDown") setActive((active + 1) % count);
    else if (event.key === "ArrowUp") setActive((active - 1 + count) % count);
    else if (event.key === "Enter") document.getElementById(optionId(active))?.click();
    else return;
    event.preventDefault();
  }

  /** The only two tab stops are the box and Close. The results are reached with the arrow keys. */
  function onTab(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab") return;
    const stops = event.currentTarget.querySelectorAll<HTMLElement>("input, button");
    const next = [...stops].find((stop) => stop !== document.activeElement);
    event.preventDefault();
    next?.focus();
  }

  let index = -1;
  return (
    <div className="flex h-full flex-col sm:max-h-[min(34rem,72vh)]" onKeyDown={onTab}>
      <div className="flex items-center gap-3 border-b border-control pr-2 pl-5">
        <Search aria-hidden="true" size={18} strokeWidth={1.75} className="shrink-0 text-ink-2" />
        <input
          autoFocus
          type="text"
          role="combobox"
          aria-label="Search pages, projects and claims"
          aria-expanded={count > 0}
          aria-controls={`${id}-list`}
          aria-activedescendant={count > 0 ? optionId(active) : undefined}
          aria-autocomplete="list"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="go"
          placeholder="Search pages, projects and claims"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onInputKey}
          className="type-body h-14 min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-ink-2"
        />
        <button type="button" onClick={onDone} className="press type-small h-11 rounded-[6px] px-3 text-ink-2 hover:text-ink">
          Close
        </button>
      </div>
      <div tabIndex={-1} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 outline-none">
        <div role="listbox" id={`${id}-list`} aria-label="Results">
          {groups.map((group) => (
            <div key={group.name} role="group" aria-labelledby={`${id}-${group.name}`} className="pb-2">
              <div id={`${id}-${group.name}`} role="presentation" className="type-fine px-3 pt-2 pb-1 text-ink-2">
                {group.name}
              </div>
              {group.items.map((item) => {
                index += 1;
                const at = index;
                return (
                  <Link
                    key={item.key}
                    id={optionId(at)}
                    href={item.href}
                    role="option"
                    aria-selected={at === active}
                    tabIndex={-1}
                    onClick={onDone}
                    onMouseMove={() => at !== active && setActive(at)}
                    className={cx(
                      "type-small flex min-h-11 flex-wrap items-center justify-between gap-x-4 rounded-[4px] px-3 py-2",
                      at === active && "bg-trace-soft outline-1 -outline-offset-1 outline-trace",
                    )}
                  >
                    <span className="font-medium">{item.label}</span>
                    {item.note ? <span className={item.absent ? "text-absent" : "text-ink-2"}>{item.note}</span> : null}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
        {count === 0 ? (
          <p className="type-small px-3 py-6 text-ink-2">Nothing matches “{query.trim()}”. Try a skill, such as Python, or a project name.</p>
        ) : null}
        {query.trim() === "" ? (
          <p className="type-fine px-3 pt-2 pb-3 text-ink-2">Type a skill, such as Python or ETL, to find the claims behind it.</p>
        ) : null}
      </div>
      <p role="status" className="sr-only">
        {query.trim() ? `${count} ${count === 1 ? "result" : "results"}` : ""}
      </p>
    </div>
  );
}
