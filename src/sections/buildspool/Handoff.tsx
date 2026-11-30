"use client";

import { useMemo, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useProject } from "@/lib/buildspool/ProjectContext";
import { sampleArt } from "@/lib/buildspool/art";
import { escapeHtml, sampleUrl } from "@/lib/buildspool/samples";
import { Arrow } from "@/app/labs/buildspool/Mark";
import styles from "./Handoff.module.css";

const desktopMotion = "(min-width: 760px) and (prefers-reduced-motion: no-preference)";

export default function Handoff() {
  const root = useRef<HTMLElement>(null);
  const { starter, brief, displayName, fileName, byteCount, downloadCurrent } = useProject();
  const stamp = useMemo(() => ({ __html: sampleArt(starter.id) }), [starter.id]);
  const headline = brief.headline.trim() || starter.brief.headline;

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-proof-reveal]", {
        yPercent: 100, duration: .65, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 88%", once: true },
      });
    });
    media.add(desktopMotion, () => {
      gsap.fromTo("[data-thread-word]", { attr: { startOffset: "12%" } }, {
        attr: { startOffset: "82%" }, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: .3 },
      });
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <section id="handoff" ref={root} className={styles.section} aria-labelledby="bs-handoff-title">
      <div className={`bs-container ${styles.spread}`}>
        <div className={styles.intro}>
          <h2 id="bs-handoff-title"><span><span data-proof-reveal>Keep a</span></span>{" "}<span><span data-proof-reveal>working copy.</span></span></h2>
          <p>The page on your bench fits in one HTML file. Your words, the artwork and the styles all travel together.</p>
          <div className={styles.actions}>
            <a href={sampleUrl(starter.id)} download={fileName} onClick={downloadCurrent}>
              Download the sample
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true"><path d="M10 2v10m-4-4 4 4 4-4M3 14v3h14v-3"/></svg>
            </a>
            <a href="#walkthrough">Try the walkthrough <Arrow direction="up-right" /></a>
          </div>
        </div>
        <div className={styles.proof}>
          <div className={styles.inner}>
            <div className={styles.folio}><span>Export proof</span><span>{(byteCount / 1024).toFixed(1)} KiB</span></div>
            <div className={styles.imprint}>
              <div><span className={styles.file}>HTML document</span><p data-proof-file>{fileName}</p></div>
              <div className={styles.stamp} aria-hidden="true" dangerouslySetInnerHTML={stamp} />
            </div>
            <div className={styles.excerpt}>
              <code><span>&lt;title&gt;</span>{escapeHtml(displayName)}<span>&lt;/title&gt;</span></code>
              <code><span>&lt;h1&gt;</span>{escapeHtml(headline)}<span>&lt;/h1&gt;</span></code>
            </div>
            <dl className={styles.notes}>
              <div><dt>Open</dt><dd>Double-click the file to view it offline.</dd></div>
              <div><dt>Edit</dt><dd>Change the headline in a text editor, save and refresh.</dd></div>
              <div><dt>Publish</dt><dd>Rename it to <code>index.html</code> and upload it to your static host.</dd></div>
            </dl>
          </div>
          <svg className={styles.thread} viewBox="0 0 560 51" fill="none" aria-hidden="true">
            <path id="bs-handoff-strand" d="M-5 31C55 31 88 15 143 22S217 47 288 28S373 10 412 21S493 39 565 22" stroke="currentColor" strokeWidth="1.1"/>
            <text dy="-4" fill="currentColor"><textPath href="#bs-handoff-strand" startOffset="64%" data-thread-word="">&lt;/html&gt;</textPath></text>
          </svg>
        </div>
      </div>
    </section>
  );
}
