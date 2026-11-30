"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import styles from "./Models.module.css";

const leads = [
  { id: "local", path: "M137 155C191 155 169 94 215 94C248 94 243 143 275 143C312 143 290 73 341 73H426" },
  { id: "hosted", path: "M137 173C177 173 171 219 210 219C244 219 245 177 278 177C321 177 305 247 351 247H426" },
];

function Socket({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <path d="m-15-9 9-7 14 1 9 11-4 13-14 6-13-6-3-8Z" fill="#757367" stroke="#191a17" strokeWidth="2" />
      <circle r="11.5" fill="#353731" stroke="#a5a393" strokeWidth="1.3" />
      <circle r="7.8" fill="#20211e" stroke="#77766a" strokeWidth="1.4" />
      <path d="M-13-4a14 14 0 0 1 15-10" stroke="#dfd6bb" strokeOpacity=".64" fill="none" />
    </g>
  );
}

function Screw({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}><circle r="3.15" fill="#888477" stroke="#171817" /><path d="m-1.6 1.5 3.2-3" stroke="#23231e" strokeWidth="1.2" /></g>;
}

function Patchboard() {
  return (
    <div className={styles.board} aria-hidden="true">
      <svg aria-hidden="true" className={styles.boardArt} viewBox="0 0 564 322" fill="none">
        <defs>
          <pattern id="bs-model-grain" width="13" height="11" patternUnits="userSpaceOnUse">
            <path d="M1 3h.5m6.2 4h.5M11 1h.6M3 9h.4" stroke="#e6ddc6" strokeOpacity=".29" strokeWidth="1" strokeLinecap="round" />
            <path d="M5 2h.5M10 9h.5" stroke="#171914" strokeOpacity=".6" strokeWidth=".9" />
          </pattern>
          <pattern id="bs-panel-dots" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r=".75" fill="#b1a890" fillOpacity=".27" />
          </pattern>
        </defs>
        <rect x="1" y="1" width="562" height="320" rx="3" fill="#353731" stroke="#58584d" />
        <rect x="2" y="2" width="560" height="318" fill="url(#bs-panel-dots)" />
        <g stroke="#999683" strokeWidth=".7" opacity=".4">
          <path d="M16 19h12m-6-6v12m512 276h12m-6-6v12M16 301h12m-6-6v12m512-288h12m-6-6v12" />
          <path d="M161 160h237" strokeDasharray="2 6" />
        </g>
        <g>
          <path d="M31 122L44 109h85l16 11v78l-14 15H32Z" fill="#242522" stroke="#171916" strokeWidth="2" />
          <path d="m32 122 12-12h85l14 10-13 8H32Z" fill="#77776c" stroke="#1b1c19" strokeWidth="1.4" />
          <path d="M32 127h99v84H32z" fill="#505249" stroke="#1c1d19" strokeWidth="1.6" />
          <path d="m131 128 13-9v78l-13 15z" fill="#3f4139" />
          <rect x="33" y="128" width="97" height="82" fill="url(#bs-model-grain)" />
          {[0,1,2,3,4].map(i => <path key={i} d={`M${44 + i*8} 117l5-4`} stroke="#282922" strokeWidth="2" strokeLinecap="round" />)}
          <path d="M47 148h54v28H47z" fill="#222520" stroke="#989686" />
          <path d="m54 161 4 3 6-9 7 15 6-13 6 7 5-3h7" stroke="#d7b593" strokeWidth="1.45" strokeLinejoin="round" />
          <Screw x={40} y={135} /><Screw x={122} y={135} /><Screw x={40} y={202} /><Screw x={122} y={202} />
          <circle cx="136" cy="155" r="6" fill="#211f1b" stroke="#8b8573" /><circle cx="136" cy="173" r="6" fill="#211f1b" stroke="#8b8573" />
        </g>
        {[73,247].map((cy,i) => <g key={cy}>
          <path d={`M407 ${cy-35}h98l12 10v55l-10 8h-99z`} fill="#22241e" stroke="#171816" strokeWidth="2" />
          <rect x="402" y={cy-41} width="102" height="69" rx="2" fill="#55564c" stroke="#20221b" strokeWidth="1.5" />
          <rect x="403" y={cy-40} width="100" height="68" fill="url(#bs-model-grain)" />
          <path d={`M404 ${cy-40}h98`} stroke="#99988a" />
          <Screw x={409} y={cy-34} /><Screw x={497} y={cy-34} /><Screw x={409} y={cy+21} /><Screw x={497} y={cy+21} />
          <Socket cx={432} cy={cy} />
          {Array.from({length:5}, (_,k) => <path key={k} d={`M468 ${cy-12+5*k}h20`} stroke="#252620" strokeWidth="2.4" strokeLinecap="round" />)}
          <circle cx="461" cy={cy-23} r="3.1" className={i === 0 ? styles.localLamp : styles.hostLamp} />
        </g>)}
        {leads.map(wire => <g key={wire.id} className={wire.id === "local" ? styles.localLead : styles.hostLead}>
          <path d={wire.path} stroke="#1a1c18" strokeWidth="11" transform="translate(0 3)" strokeLinecap="round"/>
          <path d={wire.path} stroke="var(--wire)" strokeWidth="7.5" strokeLinecap="round" />
          <path d={wire.path} stroke="var(--wire-glint)" strokeWidth="1.6" transform="translate(0 -1.6)" strokeLinecap="round" />
          <path data-route-trace d={wire.path} stroke="#e58248" strokeWidth="5.5" strokeLinecap="round" className={styles.trace} />
          <path data-route-signal={wire.id} d={wire.path} stroke="#ffe0a8" strokeWidth="3" strokeLinecap="round" opacity="0" />
          <path d={wire.id === "local" ? "M410 73h20" : "M410 247h20"} stroke="#262722" strokeWidth="10" strokeLinecap="round" />
          <path d={wire.id === "local" ? "M410 73h20" : "M410 247h20"} stroke="#a79f89" strokeWidth="7" strokeDasharray="3 2" />
        </g>)}
      </svg>
      <span className={styles.builderLabel}>Builder</span><span className={styles.localLabel}>Local model</span><span className={styles.hostLabel}>Hosted model</span>
    </div>
  );
}

export default function Models() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const panel = root.current;
    if (!panel) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)", () => {
      const board = panel.querySelector<HTMLElement>("[data-routing-figure]");
      if (!board) return;
      board.dataset.tracing = "";
      gsap.fromTo("[data-route-trace]", { drawSVG: "0%" }, { drawSVG: "100%", ease: "none",
        scrollTrigger: { trigger: board, start: "top 86%", end: "center 57%", scrub: .25 } });
      return () => { delete board.dataset.tracing; };
    });
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-model-title]", { y: -12, duration: .65, clearProps: "transform",
        scrollTrigger: { trigger: panel, start: "top 85%", once: true } });
      let pulse = gsap.timeline({ paused: true });
      const send = (event: Event) => {
        const option = event.target;
        if (!(option instanceof HTMLInputElement)) return;
        const signal = panel.querySelector(`[data-route-signal="${option.value}"]`);
        if (!signal) return;
        pulse.revert();
        pulse = gsap.timeline();
        pulse.fromTo(signal, { drawSVG: "0% 0%", opacity: .9 }, { drawSVG: "74% 100%", opacity: 1, duration: .6, ease: "power2.inOut" })
          .to(signal, { drawSVG: "100% 100%", opacity: 0, duration: .2 });
        const label = option.closest("label")?.querySelector("[data-route-knob]");
        if (label) pulse.fromTo(label, { scale: .64 }, { scale: 1, duration: .4, ease: "back.out(2)" }, 0);
      };
      panel.addEventListener("change", send);
      return () => { panel.removeEventListener("change", send); pulse.revert(); };
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <section id="models" className={styles.section} ref={root} aria-labelledby="bs-models-title">
      <div className="bs-container">
        <div className={styles.intro} data-model-title>
          <h2 id="bs-models-title">Choose where the model runs.</h2>
          <p>With a local model, your brief stays on your computer. With a hosted model, you choose the provider and use your own key.</p>
        </div>
        <div className={styles.rig}>
          <div className={styles.choice}>
            <fieldset className={styles.options}>
              <legend>Model route</legend>
              <label><input type="radio" name="bs-model-route" value="local" aria-controls="bs-local-route" defaultChecked /><span data-route-knob aria-hidden="true" />Local model</label>
              <label><input type="radio" name="bs-model-route" value="hosted" aria-controls="bs-hosted-route" /><span data-route-knob aria-hidden="true" />Hosted model</label>
            </fieldset>
            <div id="bs-local-route" className={`${styles.sheet} ${styles.localSheet}`}>
              <h3>On your machine.</h3>
              <dl><dt>Prompt destination</dt><dd>A compatible model running on your own computer.</dd>
                <dt>What you pay for</dt><dd>Your hardware and electricity. This route has no model-provider fee.</dd></dl>
            </div>
            <div id="bs-hosted-route" className={`${styles.sheet} ${styles.hostSheet}`}>
              <h3>With your provider.</h3>
              <dl><dt>Prompt destination</dt><dd>The model service you select. Your brief goes to that provider with your own API key.</dd>
                <dt>What you pay for</dt><dd>The provider bills usage to your account under its own rates.</dd></dl>
            </div>
          </div>
          <figure className={styles.figure} data-routing-figure>
            <Patchboard />
            <figcaption>Planned model connections. The walkthrough uses local examples and sends no prompts.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
