"use client";

import { useState } from "react";
import styles from "./idea-field.module.css";

const prompts = [
  { objects: "Paper clip + bus timetable", problem: "You need to remember the last ride home if your phone runs out of charge." },
  { objects: "Library bookmark + calendar", problem: "You need a simple way to see which assignment deserves your first ten minutes." },
  { objects: "Rubber band + recipe card", problem: "Your project group keeps mixing up the supplies for different tasks." },
  { objects: "Pencil ruler + lunch tray", problem: "A shared desk gets messy and people need to find their own tools quickly." },
];
const empty = { idea: "", limit: "", test: "" };

export function IdeaWorkbench() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [values, setValues] = useState(empty);
  const [status, setStatus] = useState("");
  const prompt = prompts[promptIndex];
  const completed = Object.values(values).every((s) => s.trim());
  const hasDraft = Object.values(values).some((s) => s !== "");
  const artifact = [
    "IDEA FIELD · MY IDEA CARD", "", prompt.objects, prompt.problem, "",
    "IDEA: " + values.idea.trim(), "CONSTRAINT: " + values.limit.trim(), "TEST: " + values.test.trim(),
  ].join("\n");
  const update = (key: keyof typeof values, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setStatus("");
  };

  async function copy() {
    if (!completed) return;
    try {
      await navigator.clipboard.writeText(artifact);
      setStatus("Idea card copied.");
    } catch {
      setStatus("Clipboard not available. Download the card or select its text below.");
    }
  }

  function download() {
    if (!completed) return;
    const url = URL.createObjectURL(new Blob([artifact + "\n"], {type: "text/plain;charset=utf-8"}));
    const a = document.createElement("a");
    a.href = url;
    a.download = "idea-field-card.txt";
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("Idea card downloaded.");
  }

  return <div className={styles.workbench}>
    <div>
      <div className={styles.prompt}>
        <span className={styles.promptLabel}>Prompt {promptIndex + 1} / {prompts.length}</span>
        <h3>{prompt.objects}</h3>
        <p>{prompt.problem}</p>
        <button type="button" className={styles.button + " " + styles.secondary} onClick={() => {
          const next = (promptIndex + 1) % prompts.length;
          setPromptIndex(next);
          setStatus("Prompt " + (next + 1) + " selected. Your writing is unchanged.");
        }}>Try another prompt</button>
      </div>
      <p className={styles.meta}>Your draft stays on this page. Copy or download it before you leave.</p>
      {completed && <p className={styles.card} aria-label="Idea card text">{artifact}</p>}
    </div>
    <form className={styles.form} onSubmit={(event) => { event.preventDefault(); download(); }}>
      <label className={styles.field}>
        Your idea
        <textarea value={values.idea} onChange={(e) => update("idea", e.target.value)} placeholder="I could use … to …" maxLength={220} required />
      </label>
      <label className={styles.field}>
        One constraint
        <input value={values.limit} onChange={(e) => update("limit", e.target.value)} placeholder="It has to work without …" maxLength={140} required />
      </label>
      <label className={styles.field}>
        One way to test it
        <input value={values.test} onChange={(e) => update("test", e.target.value)} placeholder="I’ll know it works if …" maxLength={170} required />
      </label>
      <div className={styles.formActions}>
        <button type="submit" className={styles.button} disabled={!completed}>Download card</button>
        <button type="button" className={styles.button + " " + styles.secondary} disabled={!completed} onClick={copy}>Copy card</button>
        <button type="button" className={styles.button + " " + styles.secondary} disabled={!hasDraft} onClick={() => {
          setValues(empty);
          setStatus("Card cleared.");
        }}>Clear fields</button>
      </div>
      <p role="status" className={styles.status}>{status}</p>
    </form>
  </div>;
}
