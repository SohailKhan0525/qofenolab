"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import styles from "./Process.module.css";

const desktopMotion = "(min-width: 800px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)";

const stages = [
  {
    title: "Start with a name.",
    detail: "The ceramics studio starter has a field for its business name. Try another name in the sheet and watch where it goes.",
  },
  {
    title: "See it in the browser.",
    detail: "The same name appears in the page masthead and in the browser tab. You can check the spelling before you export.",
  },
  {
    title: "Find it in the file.",
    detail: "Open the exported HTML in a text editor. The title element holds the name you chose, ready for your next edit.",
  },
];

export default function Process() {
  const root = useRef<HTMLElement>(null);
  const [name, setName] = useState("Kiln House");
  const displayName = name.trim() || "Kiln House";
  const safeTitle = displayName.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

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
          <p>A business name starts as a few words in a brief. Follow it into the page and the source you take home.</p>
        </div>
        <div className={styles.spread} data-process-track>
          <div className={styles.plate} data-process-plate>
            <svg className={styles.thread} viewBox="0 0 90 300" preserveAspectRatio="none" fill="none" aria-hidden="true">
              <path className={styles.guide} d="M26 157H82" />
              <path className={styles.guide} d="M82 17H43C31 17 26 25 26 37V133C26 149 17 152 12 152C4 152 4 141 13 141C18 141 26 147 26 158V265C26 279 34 283 45 283H82"/>
              <path data-process-thread d="M82 17H43C31 17 26 25 26 37V133C26 149 17 152 12 152C4 152 4 141 13 141C18 141 26 147 26 158V265C26 279 34 283 45 283H82"/>
            </svg>
            <div className={styles.swatch} data-node="0">
              <label htmlFor="bs-trace-name" className={styles.caption}>Studio name</label>
              <input id="bs-trace-name" className={styles.nameInput} autoComplete="off" spellCheck={false}
                maxLength={36} value={name} placeholder="Kiln House" onChange={e => setName(e.target.value)} />
              <noscript><style>{'#bs-trace-name{display:none!important}'}</style><strong>Kiln House</strong></noscript>
            </div>
            <div className={styles.swatch} data-node="1">
              <span className={styles.caption}>Browser tab</span>
              <div className={styles.tab}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                  <path d="M6 8h12l-1 8c-.4 3-2.5 4-5 4s-4.6-1-5-4L6 8Z" fill="currentColor"/>
                  <path d="M9 5c1.7-.4 1.2-2.1.8-2.8M13.5 5c1.7-.4 1.2-2.1.8-2.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
                <span>{displayName}</span>
                <span className={styles.tabClose} aria-hidden="true">×</span>
              </div>
            </div>
            <div className={styles.swatch} data-node="2">
              <span className={styles.caption}>index.html</span>
              <code className={styles.code}><span>&lt;title&gt;</span>{safeTitle}<span>&lt;/title&gt;</span></code>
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
