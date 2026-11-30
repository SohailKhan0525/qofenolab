"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { sampleUrl } from "@/lib/buildspool/samples";
import styles from "./Workshop.module.css";

const desktopMotion = "(min-width: 760px) and (prefers-reduced-motion: no-preference)";

const instructions = [
  { title: "Open it locally", copy: "Double-click the file to see the studio page in your browser. The styles and illustrations travel inside it.", icon: "M3 5.5h18v12H3zM7.5 21h9M12 17.5V21" },
  { title: "Edit it in your own editor", copy: "Find the headline inside the h1 element. Change the words, save, and refresh your browser.", icon: "m8.5 6-6 6 6 6m7-12 6 6-6 6M14 3l-4 18" },
  { title: "Publish it on your host", copy: "Rename the file to index.html and put it at the root of any static site. There is nothing to install.", icon: "M5 13.5v6h14v-6M12 16V3M7.5 7.5 12 3l4.5 4.5" },
];

export default function Handoff() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-sheet-line]", { y: 12, duration: .52, stagger: .09, clearProps: "transform",
        scrollTrigger: { trigger: root.current, start: "top 85%", once: true } });
    });
    media.add(desktopMotion, () => {
      gsap.to("[data-thread-word]", { x: 105, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <section id="handoff" ref={root} className={styles.handoff} aria-labelledby="bs-handoff-title">
      <div className={`bs-container ${styles.handoffGrid}`}>
        <div>
          <h2 id="bs-handoff-title" data-sheet-line="">Keep a working copy.</h2>
          <p className={styles.handoffLead} data-sheet-line="">Take the original Kiln House starter with you. Its entire page fits in one HTML file you can open, edit, and host yourself.</p>
          <div className={styles.handoffActions}>
            <a href={sampleUrl("studio")} download="kiln-house.html">Download the sample <span aria-hidden="true">↓</span></a>
            <a href="#walkthrough">Try the walkthrough <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className={styles.sheet} data-sheet-line="">
          <div className={styles.sheetHeader}>
            <span className={styles.sheetName}><svg width="15" height="17" viewBox="0 0 18 21" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M3 1.5h8l4 4.5v13.5H3zM11 1.5v5h4M5.5 11h7m-7 3h5"/></svg>kiln-house.html</span>
            <span>Handoff notes</span>
          </div>
          <ol className={styles.steps}>
            {instructions.map(step => <li key={step.title}>
              <svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"><path d={step.icon} /></svg>
              <div><h3>{step.title}</h3><p>{step.copy}</p></div>
            </li>)}
          </ol>
          <div className={styles.thread} aria-hidden="true">
            <svg viewBox="0 0 620 44" preserveAspectRatio="none" aria-hidden="true" fill="none">
              <path d="M-14 24c50 0 53-15 92-15s45 21 113 15 105-4 156-1 105-14 137-11 52 16 148 9" stroke="currentColor" strokeWidth="1.1" />
            </svg>
            <span data-thread-word="">&lt;/html&gt;</span>
          </div>
        </div>
      </div>
    </section>
  );
}
