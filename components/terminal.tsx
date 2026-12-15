"use client";

import { ArrowDown, ArrowUp, CornerDownLeft, Terminal as TerminalIcon } from "lucide-react";
import Link from "next/link";
import { FormEvent, KeyboardEvent, useRef, useState } from "react";
import { completeCommand, parseCommand } from "@/lib/terminal";

type Entry = { input: string; text: string; href?: string; suggestions?: string[]; actions?: { label: string; href: string; download?: boolean; target?: "_blank" }[] };

function ResultLink({ href, children }: { href: string; children: React.ReactNode }) {
  return href.startsWith("https://")
    ? <a className="terminal-link" href={href} target="_blank" rel="noreferrer">{children}</a>
    : <Link className="terminal-link" href={href}>{children}</Link>;
}

export function Terminal() {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  function run(command: string) {
    const result = parseCommand(command, history);
    if (command.trim()) setHistory((items) => [...items, command.trim()]);
    setHistoryIndex(-1);
    setInput("");
    if (result.text === "__clear__") { setEntries([]); return; }
    if (result.text) setEntries((items) => [...items, { input: command.trim(), ...result }]);
    if (result.href?.startsWith("/#") && window.location.pathname === "/") {
      window.history.pushState(null, "", result.href);
      document.querySelector(result.href.slice(1))?.scrollIntoView();
    } else if (result.href?.startsWith("/") && !result.suggestions) {
      window.location.assign(result.href);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); run(input); }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      const next = historyIndex < 0 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next); setInput(history[next] ?? "");
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex < 0) return;
      const next = historyIndex + 1;
      if (next >= history.length) { setHistoryIndex(-1); setInput(""); }
      else { setHistoryIndex(next); setInput(history[next] ?? ""); }
    } else if (event.key === "Tab") {
      event.preventDefault();
      const matches = completeCommand(input);
      if (matches.length === 1) setInput(`${matches[0]} `);
      else if (matches.length > 1) setEntries((items) => [...items, { input: input.trim(), text: `Suggestions: ${matches.join(" · ")}` }]);
    }
  }

  return <section className="terminal-window" aria-label="Interactive portfolio terminal">
    <div className="terminal-titlebar"><div className="window-controls" aria-hidden="true"><i /><i /><i /></div><span><TerminalIcon size={14} aria-hidden="true" /> hamza@portfolio:~</span><button className="terminal-focus" type="button" onClick={() => inputRef.current?.focus()}>Focus terminal</button></div>
    <div className="terminal-body" onClick={() => inputRef.current?.focus()}>
      <p className="terminal-welcome"><span className="prompt">➜</span> Welcome. Explore the portfolio with commands or use the navigation.</p>
      <p className="terminal-help">Type <code>help</code> to see what you can do.</p>
      <div className="terminal-output" role="log" aria-live="polite" aria-relevant="additions text">
        {entries.map((entry, index) => <div className="terminal-entry" key={`${entry.input}-${index}`}>
          <div className="terminal-command"><span className="prompt">➜</span> <span className="directory">~</span> {entry.input}</div>
          <div className="terminal-result"><span>{entry.text.split("\n").map((line, lineIndex) => <span key={lineIndex}>{line}{lineIndex < entry.text.split("\n").length - 1 && <br />}</span>)}</span>
            {entry.href && <div className="result-action"><ResultLink href={entry.href}>{entry.href.startsWith("https://") ? "Open link ↗" : "View section ↗"}</ResultLink></div>}
            {entry.actions && <div className="suggestions">{entry.actions.map((action) => <a key={action.label} href={action.href} {...(action.download ? { download: true } : {})} {...(action.target ? { target: action.target, rel: "noreferrer" } : {})}>{action.label}</a>)}</div>}
            {entry.suggestions && <div className="suggestions">{entry.suggestions.map((suggestion) => <button type="button" key={suggestion} onClick={(event) => { event.stopPropagation(); run(suggestion); }}>{suggestion}</button>)}</div>}
          </div>
        </div>)}
      </div>
      <form className="terminal-form" onSubmit={submit}>
        <label className="sr-only" htmlFor="terminal-input">Enter a portfolio command</label><span className="prompt">➜</span><span className="directory">~</span>
        <input ref={inputRef} id="terminal-input" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeyDown} autoComplete="off" spellCheck={false} aria-describedby="terminal-hint" placeholder="type a command…" />
        <span className="enter-hint"><CornerDownLeft size={13} aria-hidden="true" /> enter</span>
      </form>
      <div className="terminal-hint" id="terminal-hint"><span><kbd><ArrowUp size={11} aria-hidden="true" /></kbd><kbd><ArrowDown size={11} aria-hidden="true" /></kbd> history</span><span><kbd>Tab</kbd> autocomplete</span></div>
    </div>
  </section>;
}
