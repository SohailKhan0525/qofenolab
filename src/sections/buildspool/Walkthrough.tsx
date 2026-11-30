"use client";

import { useRef } from "react";
import type { KeyboardEvent } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { sampleUrl, starters, type StarterId } from "@/lib/buildspool/samples";
import { useProject } from "@/lib/buildspool/ProjectContext";
import styles from "./Workshop.module.css";

const tabs = ["Preview", "Source"] as const;

export default function Walkthrough() {
  const root = useRef<HTMLElement>(null);
  const tabGroup = useRef<HTMLDivElement>(null);
  const {
    starter, brief, fileName, displayName, html, byteCount, ready, view, setView, change, selectStarter, downloadCurrent,
  } = useProject();

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-work-enter]", {
        y: 15, stagger: .065, duration: .55, ease: "power2.out", clearProps: "transform",
        scrollTrigger: { trigger: root.current, start: "top 86%", once: true },
      });
    });
    return () => media.revert();
  }, { scope: root });

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const currentPanel = root.current?.querySelector('[role="tabpanel"]:not([hidden])');
      if (currentPanel) gsap.from(currentPanel, { y: 5, duration: .24, clearProps: "transform" });
    });
    return () => media.revert();
  }, { scope: root, dependencies: [starter.id, view], revertOnUpdate: true });

  // An in-place srcdoc navigation adds an iframe entry to the page's Back history.
  const previewKey = JSON.stringify([starter.id, brief.name, brief.headline, brief.description]);

  function moveTab(event: KeyboardEvent<HTMLButtonElement>) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? 1 : (tabs.indexOf(view) + 1) % 2;
    setView(tabs[next]);
    tabGroup.current?.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
  }

  return (
    <section id="walkthrough" className={styles.walkthrough} aria-labelledby="work-title" ref={root}>
      <div className="bs-container">
        <div className={styles.intro} data-work-enter="">
          <h2 id="work-title">Take a brief for a spin.</h2>
          <p>Choose a starter and change its copy. This scripted walkthrough updates the page and its source together.</p>
        </div>
        <div className={styles.workbench} data-work-enter="">
          <div className={styles.workHeader}>
            <span className={styles.workTitle}><i aria-hidden="true" /> Sample workbench</span>
            <span className={styles.workFormat}>HTML export</span>
          </div>
          <div className={styles.workBody}>
            <fieldset className={styles.briefForm} disabled={!ready}>
              <legend>Project brief</legend>
              <label htmlFor="bs-starter">Starter</label>
              <select id="bs-starter" value={starter.id} onChange={e => selectStarter(e.target.value as StarterId)}>
                {starters.map(item => <option key={item.id} value={item.id}>{item.type} · {item.brief.name}</option>)}
              </select>
              <label htmlFor="bs-name">Project name</label>
              <input id="bs-name" type="text" maxLength={64} value={brief.name} onChange={e => change("name", e.target.value)} />
              <label htmlFor="bs-headline">Headline</label>
              <input id="bs-headline" type="text" maxLength={110} value={brief.headline} onChange={e => change("headline", e.target.value)} />
              <label htmlFor="bs-description">Short description</label>
              <textarea id="bs-description" maxLength={320} rows={3} value={brief.description} onChange={e => change("description", e.target.value)} />
            </fieldset>
            <div className={styles.output}>
              <div className={styles.outputBar}>
                <div className={styles.viewTabs} data-view={view} role="tablist" aria-label="Walkthrough output" ref={tabGroup}>
                  {tabs.map(tab => <button type="button" key={tab} id={`bs-tab-${tab}`}
                    aria-controls={`bs-panel-${tab}`} role="tab" aria-selected={view === tab}
                    tabIndex={view === tab ? 0 : -1} disabled={!ready && tab !== "Preview"}
                    onKeyDown={moveTab} onClick={() => setView(tab)}>{tab}</button>)}
                </div>
                <span className={styles.fileLabel} title={fileName}>{fileName}</span>
              </div>
              <div id="bs-panel-Preview" className={styles.panel} role="tabpanel" aria-labelledby="bs-tab-Preview" hidden={view !== "Preview"}>
                <iframe key={previewKey} title={`${displayName} website preview`} sandbox="" srcDoc={html} data-lenis-prevent="" />
              </div>
              <div id="bs-panel-Source" className={styles.panel} role="tabpanel" aria-labelledby="bs-tab-Source" hidden={view !== "Source"}>
                {view === "Source" && <pre tabIndex={0} aria-label="Exported HTML source" data-lenis-prevent=""><code>{html}</code></pre>}
              </div>
            </div>
          </div>
          <div className={styles.workFooter}>
            <span className={styles.fileInfo}><span aria-hidden="true">⌁</span> <span>{fileName}</span><span className={styles.size}>{(byteCount / 1024).toFixed(1)} KiB</span></span>
            <a className={styles.download} href={sampleUrl(starter.id)}
              download={fileName} onClick={downloadCurrent}>Download HTML
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M10 2v10m-4-4 4 4 4-4M3 13v4h14v-4" /></svg>
            </a>
          </div>
        </div>
        <noscript><p className={styles.noScript}>The studio example and its download work here. Enable JavaScript to edit the brief, or open the other examples from the starter collection.</p></noscript>
      </div>
    </section>
  );
}
