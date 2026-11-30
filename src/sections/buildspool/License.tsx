"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import styles from "./Endmatter.module.css";

const terms = [1, 6, 12] as const;
const license = 19;
const proMonthly = 25;
const money = (value: number) => `$${value}`;

export default function License() {
  const root = useRef<HTMLElement>(null);
  const [months, setMonths] = useState<number>(1);
  const pro = proMonthly * months;
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-ticket]", { y: 18, rotation: -.6, duration: .72, clearProps: "transform", immediateRender: false,
        scrollTrigger: { trigger: root.current, start: "top 84%", once: true } });
    });
    return () => media.revert();
  }, { scope: root });
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-length]", { scaleX: .86, transformOrigin: "left", duration: .32, clearProps: "transform" });
    });
    return () => media.revert();
  }, { scope: root, dependencies: [months], revertOnUpdate: true });

  return <section id="license" aria-labelledby="bs-license-title" ref={root} className={styles.license}>
    <div className="bs-container">
      <div className={styles.sectionLead}>
        <h2 id="bs-license-title">One builder.<br />One payment.</h2>
        <p>The planned lifetime license covers the builder and its tools. You choose where your projects run and which model powers them.</p>
      </div>
      <div className={styles.licenseGrid}>
        <article className={styles.ticket} data-ticket>
          <div className={styles.ticketHead}><strong>Buildspool</strong><span>Lifetime license</span></div>
          <div className={styles.price}><span>$19</span><small>USD<br />paid once</small></div>
          <ul><li>One builder, reusable project starters</li><li>Local and bring-your-own-key model options</li><li>Full editable project source</li></ul>
          <p className={styles.note}>Planned launch price. Checkout opens with the product release. Optional hosted AI and hosting are billed separately.</p>
        </article>
        <div className={styles.comparison}>
          <h3>Compare the license cost.</h3>
          <p>See how the cost changes over time with Lovable Pro on monthly billing.</p>
          <fieldset className={styles.term}>
            <legend>Comparison period</legend>
            {terms.map(n => <label key={n}><input type="radio" name="bs-term" checked={months === n} onChange={() => setMonths(n)} /><span>{n} {n === 1 ? "month" : "months"}</span></label>)}
          </fieldset>
          <div className={styles.rows} aria-live="polite" aria-atomic="true">
            <div><div className={styles.rowLabel}><span>Buildspool license</span><strong>{money(license)}</strong></div><div className={styles.track}><i data-length style={{width:`${100*license/pro}%`}} /></div></div>
            <div><div className={styles.rowLabel}><span>Lovable Pro subscription</span><strong>{money(pro)}</strong></div><div className={styles.track}><i data-length className={styles.proLine} /></div></div>
          </div>
          <p className={styles.note}>Lovable Pro starts at $25/month with 100 monthly credits. Lovable also offers a free plan. Figures compare license fees in USD, before tax and usage charges.</p>
          <a href="https://lovable.dev/pricing" className={styles.source}>Lovable pricing · checked Nov 30, 2026 <span aria-hidden="true">↗</span></a>
          <noscript><p>At six months, the license totals are $19 and $150. At twelve months they are $19 and $300.</p></noscript>
        </div>
      </div>
    </div>
  </section>;
}
