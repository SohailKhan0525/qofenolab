"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Arrow } from "@/app/labs/buildspool/Mark";
import styles from "./Endmatter.module.css";

function LooseEnd() {
  return <svg aria-hidden="true" viewBox="0 0 480 420" fill="none" className={styles.looseEnd}>
    <g stroke="#777368" strokeWidth=".8" strokeDasharray="1 5"><path d="M20 320h435M235 22v371" /><ellipse cx="236" cy="223" rx="189" ry="107" /></g>
    <g strokeLinecap="round">
      {Array.from({length:21},(_,n) => {
        const d = n * 1.47;
        return <path key={n} data-wind d={`M${-30+d} ${310+d*.2} C${120+d} ${357-d} ${375-d} ${218+d} ${336-d} ${128+d} C${289-d} ${15+d} ${100+d} ${85+d} ${126+d} ${233-d} C${153+d} ${377-d} 390 ${338-d} 520 ${230-d}`}
          stroke={n%5===0?"#ffae74":n%3===0?"#cb4e28":"#eb7840"} strokeWidth={n%4===0?1.8:1.05} />;
      })}
    </g>
  </svg>;
}
export default function Close() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-wind]", { x: -20, rotation: -4, transformOrigin: "50% 50%", stagger: .016,
        duration: .78, ease: "power2.out", immediateRender:false, scrollTrigger:{trigger:root.current,start:"top 88%",once:true} });
    });
    return () => media.revert();
  }, {scope:root});
  return <section className={styles.closing} ref={root} aria-labelledby="bs-closing-title">
    <div className={`bs-container ${styles.closeGrid}`}><div>
      <h2 id="bs-closing-title">Take a project<br />home.</h2><p>Give a starter your own headline. Download the result, open the file, and see what you’d change next.</p>
      <a className={styles.closeButton} href="#walkthrough">Try the walkthrough <Arrow /></a>
    </div><LooseEnd /></div>
  </section>;
}
