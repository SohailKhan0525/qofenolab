"use client";

import { useRef, type MouseEvent } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Arrow } from "@/app/labs/buildspool/Mark";
import styles from "./Endmatter.module.css";

function coil(n: number, tension = 0) {
  const d = n * 1.47;
  return `M${-30+d} ${310+d*.2} C${120+d} ${357-d-tension} ${375-d-tension} ${218+d} ${336-d-tension} ${128+d+tension} C${289-d-tension} ${15+d+tension} ${100+d+tension} ${85+d+tension} ${126+d+tension} ${233-d} C${153+d+tension} ${377-d-tension} 390 ${338-d} 520 ${230-d}`;
}
function LooseEnd() {
  return <svg aria-hidden="true" viewBox="0 0 480 420" fill="none" className={styles.looseEnd}>
    <g stroke="#777368" strokeWidth=".8" strokeDasharray="1 5"><path d="M20 320h435M235 22v371" /><ellipse cx="236" cy="223" rx="189" ry="107" /></g>
    <g strokeLinecap="round">
      {Array.from({length:21},(_,n) => {
        return <path key={n} data-wind d={coil(n)}
          stroke={n%5===0?"#ffae74":n%3===0?"#cb4e28":"#eb7840"} strokeWidth={n%4===0?1.8:1.05} />;
      })}
    </g>
  </svg>;
}
function returnToTop(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const wordmark = document.querySelector<HTMLAnchorElement>("#top .bs-wordmark");
  if (!wordmark) return;
  event.preventDefault();
  if (window.location.hash !== "#top") window.history.pushState(window.history.state, "", "#top");
  wordmark.focus({ preventScroll:true });
  window.scrollTo({ top:0, behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}
export default function Close() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const release = gsap.timeline({scrollTrigger:{trigger:root.current,start:"top 80%",once:true}});
      release.fromTo("[data-wind]", { attr:{d:(n: number) => coil(n, 45)} },
        { attr:{d:(n: number) => coil(n)}, duration:1.05, ease:"power3.out", stagger:.009 }, 0)
        .from("[data-close-title]", { y:8, scale:.975, transformOrigin:"left bottom", duration:.65, clearProps:"transform" }, .1);
      const ring = root.current?.querySelector<SVGCircleElement>("[data-progress-ring]");
      if (ring) ScrollTrigger.create({start:0, end:"max", onUpdate:self => { ring.style.strokeDashoffset = String(1 - self.progress); },
        onRefresh:self => { ring.style.strokeDashoffset = String(1 - self.progress); }});
      return () => { ring?.style.removeProperty("stroke-dashoffset"); };
    });
    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const button = root.current?.querySelector<HTMLAnchorElement>("[data-close-cta]");
      const arrow = button?.querySelector("svg");
      if (!button || !arrow) return;
      const follow = gsap.quickTo(arrow, "x", { duration:.24, ease:"power2.out" });
      const move = (e: PointerEvent) => {
        const box = button.getBoundingClientRect();
        follow((e.clientX - box.left) / box.width * 5);
      };
      const reset = () => { follow(0); };
      button.addEventListener("pointermove", move);
      button.addEventListener("pointerleave", reset);
      return () => { button.removeEventListener("pointermove", move); button.removeEventListener("pointerleave", reset); };
    });
    return () => media.revert();
  }, {scope:root});
  return <section className={styles.closing} ref={root} aria-labelledby="bs-closing-title">
    <div className={`bs-container ${styles.closeGrid}`}><div>
      <h2 id="bs-closing-title" data-close-title>Take a project<br />home.</h2><p>Give a starter your own headline, then open the finished file on your computer.</p>
      <div className={styles.closeActions}>
        <a className={styles.closeButton} href="#walkthrough" data-close-cta>Try the walkthrough <Arrow /></a>
        <a className={styles.backTop} href="#top" onClick={returnToTop}><svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="12" stroke="#65695f" />
          <circle data-progress-ring cx="14" cy="14" r="12" pathLength="1" transform="rotate(-90 14 14)" stroke="#ee9a68" strokeWidth="1.6" strokeDasharray="1" />
          <path d="M14 19V9m-4 4 4-4 4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>Back to top</a>
      </div>
    </div><LooseEnd /></div>
  </section>;
}
