"use client";

import { useRef } from "react";
import { useProject } from "@/lib/buildspool/ProjectContext";
import { gsap, useGSAP } from "@/lib/gsap";
import { sampleArt } from "@/lib/buildspool/art";
import { filename, sampleUrl, starters } from "@/lib/buildspool/samples";
import { Arrow } from "@/app/labs/buildspool/Mark";
import styles from "./Workshop.module.css";

export default function Starters() {
  const root = useRef<HTMLElement>(null);
  const { ready, selectStarter } = useProject();
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = root.current?.querySelectorAll<HTMLElement>("[data-starter-card]");
      if (!cards) return;
      gsap.from(cards, { y: 18, duration: .6, stagger: .08, clearProps: "transform",
        scrollTrigger: { trigger: root.current?.querySelector("ul"), start: "top 87%", once: true },
      });
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <section id="starters" className={styles.starters} ref={root} aria-labelledby="bs-starters-title">
      <div className="bs-container">
        <div className={styles.starterIntro}>
          <h2 id="bs-starters-title">Pick a starting point.</h2>
          <p>Three briefs, three different page structures. Open an example, or take it back to the bench and make it yours.</p>
        </div>
        <ul className={styles.starterGrid}>
          {starters.map(starter => <li className={styles.starterCard} key={starter.id} data-starter-card="">
            <div className={styles.starterCover} aria-hidden="true" dangerouslySetInnerHTML={{ __html: sampleArt(starter.id) }} />
            <span className={styles.starterType}>{starter.type}</span>
            <h3>{starter.brief.name}</h3>
            <p>{starter.use}</p>
            <div className={styles.starterFooter}>
              <a className={styles.useLink} href={ready ? `?starter=${starter.id}#walkthrough` : sampleUrl(starter.id)}
                download={ready ? undefined : filename(starter.brief.name)}
                aria-label={`${ready ? "Use this starter" : "Download starter"}: ${starter.brief.name}`} onClick={event => {
                  if (!ready || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
                  event.preventDefault();
                  selectStarter(starter.id);
                  document.getElementById("walkthrough")?.scrollIntoView({ block: "start" });
                  document.getElementById("bs-starter")?.focus({ preventScroll: true });
                }}>
                {ready ? "Use this starter" : "Download starter"} <Arrow direction={ready ? "up-right" : "down"} />
              </a>
              <a className={styles.sampleLink} href={sampleUrl(starter.id)} aria-label={`Open example: ${starter.brief.name}`}>Open example</a>
            </div>
          </li>)}
        </ul>
      </div>
    </section>
  );
}
