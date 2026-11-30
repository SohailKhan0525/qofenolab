"use client";

import { useRef, type MouseEvent } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { sampleArt } from "@/lib/buildspool/art";
import { sampleUrl, starters, type StarterId } from "@/lib/buildspool/samples";
import styles from "./Workshop.module.css";

function startHere(event: MouseEvent<HTMLAnchorElement>, starter: StarterId) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  const target = document.getElementById("walkthrough");
  if (!target) return;
  event.preventDefault();
  const url = new URL(window.location.href);
  url.searchParams.set("starter", starter);
  url.hash = "walkthrough";
  if (url.href !== window.location.href) window.history.pushState(window.history.state, "", url);
  window.dispatchEvent(new Event("buildspool:open-starter"));
  target.scrollIntoView({ block: "start" });
  document.getElementById("bs-starter")?.focus({ preventScroll: true });
}

export default function Starters() {
  const root = useRef<HTMLElement>(null);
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
              <a className={styles.useLink} href={`?starter=${starter.id}#walkthrough`}
                aria-label={`Use this starter: ${starter.brief.name}`} onClick={e => startHere(e, starter.id)}>
                Use this starter <span aria-hidden="true">↗</span>
              </a>
              <a className={styles.sampleLink} href={sampleUrl(starter.id)} aria-label={`Open example: ${starter.brief.name}`}>Open example</a>
            </div>
          </li>)}
        </ul>
      </div>
    </section>
  );
}
