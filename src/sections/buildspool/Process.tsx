"use client";

import { useRef } from "react";
import { useProject } from "@/lib/buildspool/ProjectContext";
import { escapeHtml } from "@/lib/buildspool/samples";
import { gsap, useGSAP } from "@/lib/gsap";
import styles from "./Process.module.css";

const desktopMotion = "(min-width: 800px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)";

const stages = [
  {
    title: "Start with a name.",
    detail: "Give your project a name here or in the workbench. Both fields edit the same brief.",
  },
  {
    title: "See it in the browser.",
    detail: "The page masthead and the browser tab pick up those words. Change a letter here to see both update.",
  },
  {
    title: "Find it in the file.",
    detail: "The title element is already in the HTML you can download. Open the file in your editor to keep working.",
  },
];

export default function Process() {
  const root = useRef<HTMLElement>(null);
  const { starter, brief, displayName, fileName, change, ready } = useProject();

  useGSAP(() => {
    if (!root.current) return;
    const section = root.current;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-process-title]", {
        y: -12, duration: .7, clearProps: "transform",
        scrollTrigger: { trigger: section, start: "top 88%", once: true },
      });
    });
    media.add(desktopMotion, () => {
      const track = section.querySelector("[data-process-track]");
      const plate = section.querySelector<HTMLElement>("[data-process-plate]");
      if (!track || !plate) return;
      // S1 / S6: the sheet stays within its own column as the field travels through three representations.
      const progress = { position: 0 };
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: track, start: "top 38%", end: "bottom 64%", scrub: .3 },
      });
      timeline.fromTo("[data-process-thread]", { drawSVG: "0%" }, { drawSVG: "100%", duration: 1, ease: "none" }, 0)
        .to(progress, {
          position: 2, duration: 1, ease: "none",
          onUpdate: () => { plate.dataset.stage = String(Math.round(progress.position)); },
        }, 0);
      return () => { delete plate.dataset.stage; };
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <section className={styles.section} id="process" ref={root} aria-labelledby="bs-process-title">
      <div className="bs-container">
        <div className={styles.intro} data-process-title>
          <h2 id="bs-process-title">Follow one field.</h2>
          <p>See how a name in your brief becomes a browser title and a line of source. This sheet follows your current project.</p>
        </div>
        <div className={styles.spread} data-process-track>
          <div className={styles.plate} data-process-plate>
            <svg className={styles.thread} viewBox="0 0 90 300" preserveAspectRatio="none" fill="none" aria-hidden="true">
              <path className={styles.guide} d="M26 157H82" />
              <path className={styles.guide} d="M82 17H43C31 17 26 25 26 37V133C26 149 17 152 12 152C4 152 4 141 13 141C18 141 26 147 26 158V265C26 279 34 283 45 283H82"/>
              <path data-process-thread d="M82 17H43C31 17 26 25 26 37V133C26 149 17 152 12 152C4 152 4 141 13 141C18 141 26 147 26 158V265C26 279 34 283 45 283H82"/>
            </svg>
            <div className={styles.swatch} data-node="0">
              <label htmlFor="bs-trace-name" className={styles.caption}>Project name</label>
              <input id="bs-trace-name" className={styles.nameInput} autoComplete="off" spellCheck={false}
                maxLength={64} value={brief.name} placeholder={starter.brief.name} disabled={!ready} onChange={e => change("name", e.target.value)} />
              <noscript><style>{'#bs-trace-name{display:none!important}'}</style><strong>Kiln House</strong></noscript>
            </div>
            <div className={styles.swatch} data-node="1">
              <span className={styles.caption}>Browser tab</span>
              <div className={styles.tab}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                  <path d="M5.5 3.5h8l5 5v12h-13zM13 3.5v6h5.5M8.5 14h7m-7 3h4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                <span>{displayName}</span>
                <span className={styles.tabClose} aria-hidden="true">×</span>
              </div>
            </div>
            <div className={styles.swatch} data-node="2">
              <span className={styles.caption}>{fileName}</span>
              <code className={styles.code}><span>&lt;title&gt;</span>{escapeHtml(displayName)}<span>&lt;/title&gt;</span></code>
            </div>
          </div>
          <ol className={styles.steps}>
            {stages.map(stage => (
              <li key={stage.title}>
                <h3>{stage.title}</h3>
                <p>{stage.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
