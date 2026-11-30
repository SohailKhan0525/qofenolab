"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import styles from "./Endmatter.module.css";

const answers = [
  ["Can I use this for a business website?", "Yes. Start with the studio example for a business, the launch example for a product, or the field notebook for a small tool. Edit the sample, then download the page to keep working on it."],
  ["Is there a free Buildspool plan?", "The product is planned as a single paid lifetime license. The public walkthrough is an interactive sample you can explore before deciding whether it suits you."],
  ["Does $19 include model calls and hosting?", "The proposed price covers one builder’s software license. Running a local model uses your own hardware. A hosted model or hosting service can bill you directly for usage."],
  ["What can I download today?", "Each walkthrough exports a standalone HTML file containing that example’s layout, styles and any interactions. Open it in your browser or edit it in a text editor. The walkthrough uses local templates."],
  ["Can I buy the lifetime license now?", "Buildspool is in preview. This page shows the planned price and lets you explore an example. Payments will open when the builder launches."],
];

export default function Questions() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-answer-rule]", { scaleX: 0, transformOrigin: "left", duration: .5, stagger: .045,
        immediateRender: false, scrollTrigger: { trigger: root.current, start: "top 82%", once: true } });
    });
    return () => media.revert();
  }, { scope: root });
  return <section id="questions" className={styles.questions} aria-labelledby="bs-questions-heading" ref={root}>
    <div className={`bs-container ${styles.questionGrid}`}>
      <h2 id="bs-questions-heading">Before you<br />build.</h2>
      <div className={styles.faqs}>{answers.map(([question, answer]) =>
        <details key={question} onToggle={() => ScrollTrigger.refresh()}>
          <summary><i aria-hidden="true" data-answer-rule />{question}<span aria-hidden="true" /></summary>
          <p>{answer}</p>
        </details>)}</div>
    </div>
  </section>;
}
