"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Arrow } from "@/app/labs/buildspool/Mark";
import styles from "./Endmatter.module.css";

const terms = [1, 6, 12] as const;
const license = 19;
const proMonthly = 25;
const scaleMax = proMonthly * 12;
const money = (value: number) => `$${value}`;

export default function License() {
  const root = useRef<HTMLElement>(null);
  const [announcement, setAnnouncement] = useState("");
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-ticket]", { y: 18, rotation: -.6, duration: .72, clearProps: "transform", immediateRender: false,
        scrollTrigger: { trigger: root.current, start: "top 84%", once: true } });
      const chart = root.current?.querySelector<HTMLElement>("[data-comparison]");
      const amount = chart?.querySelector<HTMLElement>("[data-animated-cost]");
      const bar = chart?.querySelector<HTMLElement>("[data-pro-line]");
      if (!chart || !amount || !bar) return;
      const selectedCost = () => Number(chart.querySelector<HTMLInputElement>("input:checked")?.value || 1) * proMonthly;
      const counter = { value: selectedCost() };
      let tween: gsap.core.Tween | undefined;
      const paint = () => {
        amount.textContent = money(Math.round(counter.value));
        bar.style.transform = `scaleX(${counter.value / scaleMax})`;
      };
      const compare = () => {
        tween?.kill();
        tween = gsap.to(counter, { value: selectedCost(), duration: .48, ease: "power2.out", onUpdate: paint });
      };
      paint();
      chart.dataset.animated = "";
      chart.addEventListener("change", compare);
      return () => {
        tween?.kill();
        chart.removeEventListener("change", compare);
        delete chart.dataset.animated;
        bar.style.removeProperty("transform");
      };
    });
    return () => media.revert();
  }, { scope: root });
  return <section id="license" aria-labelledby="bs-license-title" ref={root} className={styles.license}>
    <div className="bs-container">
      <div className={styles.sectionLead}>
        <h2 id="bs-license-title">One builder.<br />One payment.</h2>
        <p>Pay once for the builder. Bring your own model and host your finished site wherever you like.</p>
      </div>
      <div className={styles.licenseGrid}>
        <article className={styles.ticket} data-ticket>
          <div className={styles.ticketHead}><strong>Buildspool</strong><span>Lifetime license</span></div>
          <div className={styles.price}><span>$19</span><small>USD<br />paid once</small></div>
          <ul><li>One builder, reusable project starters</li><li>Local and bring-your-own-key model options</li><li>Full editable project source</li></ul>
          <p className={styles.note}>Planned launch price. Checkout opens with the product release. Optional hosted AI and hosting are billed separately.</p>
        </article>
        <div className={styles.comparison} data-comparison>
          <h3>Compare the license cost.</h3>
          <p>Choose how long you’ll build. The Buildspool fee stays at $19.</p>
          <fieldset className={styles.term}>
            <legend>Comparison period</legend>
            <div className={styles.termOptions}>
              {terms.map(n => <label key={n}><input type="radio" name="bs-term" value={n} defaultChecked={n === 1}
                onChange={() => setAnnouncement(`At ${n} ${n === 1 ? "month" : "months"}, Buildspool costs $19 and Lovable Pro costs ${money(proMonthly * n)}.`)} />
                <span>{n} {n === 1 ? "month" : "months"}</span></label>)}
            </div>
          </fieldset>
          <div className={styles.rows}>
            <div><div className={styles.rowLabel}><span>Buildspool license</span><strong>{money(license)}</strong></div>
              <div className={styles.track} aria-hidden="true"><i style={{transform:`scaleX(${license / scaleMax})`}} /></div></div>
            <div><div className={styles.rowLabel}><span>Lovable Pro subscription</span>
              <strong><span className={styles.staticCost}>{terms.map(n => <span key={n} data-term-cost={n}>{money(proMonthly * n)}</span>)}</span>
                <span data-animated-cost className={styles.animatedCost} aria-hidden="true">{money(proMonthly)}</span></strong></div>
              <div className={styles.track} aria-hidden="true"><i data-pro-line className={styles.proLine} /></div></div>
          </div>
          <div className={styles.scale} aria-hidden="true"><span>$0</span><span>{money(scaleMax/2)}</span><span>{money(scaleMax)}</span></div>
          <span role="status" className={styles.srOnly}>{announcement}</span>
          <p className={styles.note}>Lovable Pro starts at $25/month with 100 monthly credits. Lovable also offers a free plan. Figures compare license fees in USD, before tax and usage charges.</p>
          <a href="https://lovable.dev/pricing" className={styles.source}>Lovable pricing · checked Nov 30, 2026 <Arrow direction="up-right" /></a>
        </div>
      </div>
    </div>
  </section>;
}
