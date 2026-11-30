"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { buildSample, filename, getStarter, sampleUrl, starters } from "@/lib/buildspool/samples";
import type { SampleBrief, StarterId } from "@/lib/buildspool/samples";
import styles from "./Workshop.module.css";

const tabs = ["Preview", "Source"] as const;
type View = typeof tabs[number];

export default function Walkthrough() {
  const root = useRef<HTMLElement>(null);
  const tabGroup = useRef<HTMLDivElement>(null);
  const codeStatus = useRef<HTMLSpanElement>(null);
  const [selected, setSelected] = useState<StarterId>("studio");
  const [drafts, setDrafts] = useState<Partial<Record<StarterId, SampleBrief>>>({});
  const [view, setView] = useState<View>("Preview");
  const [ready, setReady] = useState(false);
  const starter = getStarter(selected)!;
  const brief = drafts[selected] ?? starter.brief;
  const html = useMemo(() => buildSample(starter, brief), [starter, brief]);
  const byteCount = useMemo(() => new TextEncoder().encode(html).byteLength, [html]);

  useEffect(() => {
    const readLocation = () => {
      const requested = getStarter(new URLSearchParams(window.location.search).get("starter"));
      setSelected(requested?.id ?? "studio");
      setView("Preview");
    };
    readLocation();
    setReady(true);
    window.addEventListener("popstate", readLocation);
    window.addEventListener("buildspool:open-starter", readLocation);
    return () => {
      window.removeEventListener("popstate", readLocation);
      window.removeEventListener("buildspool:open-starter", readLocation);
    };
  }, []);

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
      // A short T7 code-label reveal leaves the source itself selectable.
      const status = codeStatus.current;
      if (view === "Source" && status) {
        const text = "index.html";
        const cursor = { count: 0 };
        gsap.to(cursor, { count: text.length, duration: .25, ease: "none",
          onUpdate: () => { status.textContent = text.slice(0, Math.round(cursor.count)); },
          onComplete: () => { status.textContent = text; },
        });
      }
    });
    return () => media.revert();
  }, { scope: root, dependencies: [selected, view], revertOnUpdate: true });

  function change(field: keyof SampleBrief, value: string) {
    setDrafts(current => ({ ...current, [selected]: { ...(current[selected] ?? starter.brief), [field]: value } }));
  }

  function moveTab(event: KeyboardEvent<HTMLButtonElement>) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? 1 : (tabs.indexOf(view) + 1) % 2;
    setView(tabs[next]);
    tabGroup.current?.querySelectorAll<HTMLButtonElement>("button")[next]?.focus();
  }

  function downloadCurrent(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!ready || !drafts[selected]) return;
    event.preventDefault();
    const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename(brief.name.trim() || starter.brief.name);
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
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
              <select id="bs-starter" value={selected} onChange={e => { setSelected(e.target.value as StarterId); }}>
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
                <div className={styles.viewTabs} role="tablist" aria-label="Walkthrough output" ref={tabGroup}>
                  {tabs.map(tab => <button type="button" key={tab} id={`bs-tab-${tab}`}
                    aria-controls={`bs-panel-${tab}`} role="tab" aria-selected={view === tab}
                    tabIndex={view === tab ? 0 : -1} disabled={!ready && tab !== "Preview"}
                    onKeyDown={moveTab} onClick={() => setView(tab)}>{tab}</button>)}
                </div>
                <span aria-hidden="true" ref={codeStatus} className={styles.fileLabel}>index.html</span>
              </div>
              <div id="bs-panel-Preview" className={styles.panel} role="tabpanel" aria-labelledby="bs-tab-Preview" hidden={view !== "Preview"}>
                <iframe title={`${brief.name.trim() || starter.brief.name} website preview`} sandbox="" srcDoc={html} data-lenis-prevent="" />
              </div>
              <div id="bs-panel-Source" className={styles.panel} role="tabpanel" aria-labelledby="bs-tab-Source" hidden={view !== "Source"}>
                {view === "Source" && <pre tabIndex={0} aria-label="Exported HTML source" data-lenis-prevent=""><code>{html}</code></pre>}
              </div>
            </div>
          </div>
          <div className={styles.workFooter}>
            <span className={styles.fileInfo}><span aria-hidden="true">⌁</span> <span>{filename(brief.name.trim() || starter.brief.name)}</span><span className={styles.size}>{(byteCount / 1024).toFixed(1)} KiB</span></span>
            <a className={styles.download} href={sampleUrl(selected)}
              download={filename(brief.name.trim() || starter.brief.name)} onClick={downloadCurrent}>Download HTML
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M10 2v10m-4-4 4 4 4-4M3 13v4h14v-4" /></svg>
            </a>
          </div>
        </div>
        <noscript><p className={styles.noScript}>The studio example and its download work here. Enable JavaScript to edit the brief, or open the other examples from the starter collection.</p></noscript>
      </div>
    </section>
  );
}
