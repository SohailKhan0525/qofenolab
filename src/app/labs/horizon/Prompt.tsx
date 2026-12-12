"use client";
import { useState, useRef, useEffect } from "react";
import { Icon } from "./Marks";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = useState<"done" | "manual" | "idle">("idle");
  const last = useRef(text);
  useEffect(() => {
    last.current = text;
    setStatus("idle");
  }, [text]);
  useEffect(() => {
    if (status !== "done") return;
    const timeout = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timeout);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      if (text === last.current) setStatus("done");
    } catch {
      if (text === last.current) setStatus("manual");
    }
  }
  return (
    <div className="hz-clipboard">
      <button
        type="button"
        className="hz-cta"
        onClick={copy}
        aria-live="polite"
      >
        {status === "done" ? "Copied" : label}
        <Icon name={status === "done" ? "check" : "copy"} />
      </button>
      {status === "manual" && (
        <div className="hz-manual">
          <label>
            Copy the selected text manually
            <textarea
              aria-label={label}
              readOnly
              value={text}
              autoFocus
              onFocus={(e) => e.currentTarget.select()}
            />
          </label>
        </div>
      )}
    </div>
  );
}

const jobs = [
  [
    "Summarize notes",
    "Summarize these notes for",
    "Divide the summary into decisions, open questions, and next steps.",
  ],
  [
    "Rewrite a draft",
    "Rewrite this draft for",
    "Use plain language. Keep the original meaning and make the request clear in the first sentence.",
  ],
  [
    "Compare options",
    "Compare these options for",
    "List the main trade-off for each option and recommend one based on the constraints.",
  ],
];
export function Prompt() {
  const [job, setJob] = useState(0);
  const [audience, setAudience] = useState("");
  const [context, setContext] = useState("");
  const prompt =
    jobs[job][1] +
    " " +
    (audience.trim() || "my team") +
    ". " +
    jobs[job][2] +
    " Flag anything that needs confirmation.\n\n" +
    (context.trim() || "[Paste your material here]");
  return (
    <section
      id="guide"
      className="hz-split hz-builder"
      aria-labelledby="guide-title"
    >
      <div className="hz-copy">
        <span className="hz-kicker">
          <i />
          Prompt builder
        </span>
        <h2 id="guide-title">
          Make it <em>yours.</em>
        </h2>
        <p>
          Choose a task and a reader. Take the finished prompt to the AI
          assistant you use today.
        </p>
        <div className="hz-fields">
          <label>
            Task
            <span>
              <select
                value={job}
                onChange={(e) => setJob(Number(e.target.value))}
              >
                {jobs.map(([label], i) => (
                  <option key={label} value={i}>
                    {label}
                  </option>
                ))}
              </select>
              <Icon name="chevron" />
            </span>
          </label>
          <label>
            Audience
            <input
              placeholder="My team"
              maxLength={90}
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
            />
          </label>
          <label>
            Source material (optional)
            <textarea
              data-lenis-prevent=""
              placeholder="Paste notes, a draft, or two options…"
              rows={3}
              maxLength={5000}
              value={context}
              onChange={(e) => setContext(e.target.value)}
            />
          </label>
        </div>
      </div>
      <div className="hz-output">
        <div className="hz-prompt">
          <span className="hz-kicker">Your prompt</span>
          <p data-lenis-prevent="" tabIndex={0}>
            {prompt}
          </p>
          <CopyButton text={prompt} label="Copy prompt" />
        </div>
        <span>Built in your browser. Nothing is sent to an AI.</span>
      </div>
    </section>
  );
}
