"use client";

import { useId, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import styles from "./MeowIllustrations.module.css";

type ArtProps = { className?: string };
type Scene = "mint" | "domain" | "usage" | "review";

/** Each drawing owns only its internal targets. Page motion may animate its wrapper. */
function useDrawingMotion(scene: Scene) {
  const root = useRef<HTMLDivElement>(null);
  const played = useRef(false);
  useGSAP(() => {
    const media = gsap.matchMedia(root);
    media.add({
      allow: "(prefers-reduced-motion: no-preference)",
      reduce: "(prefers-reduced-motion: reduce)",
    }, (context) => {
      if (!root.current || context.conditions?.reduce || played.current) return;
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        onStart: () => { played.current = true; },
        scrollTrigger: { trigger: root.current, start: "top 88%", once: true },
      });
      if (scene === "mint") {
        timeline
          .from("[data-mint-ticket]", { x: -30, y: -13, rotation: -6, transformOrigin: "center", duration: 1.05, immediateRender: false }, 0)
          .from("[data-mint-path]", { strokeDashoffset: 1, duration: 1.15, ease: "none", immediateRender: false }, 0.35)
          .from("[data-mint-disc]", { y: 26, rotation: 3, transformOrigin: "center", stagger: 0.16, duration: 1.1, immediateRender: false }, 0.75)
          .from("[data-mint-crown]", { y: -28, rotation: -7, transformOrigin: "center", duration: 1.4, immediateRender: false }, 1.25)
          .from("[data-mint-star]", { scale: 0.72, rotation: -40, transformOrigin: "center", stagger: 0.12, duration: 0.85, immediateRender: false }, 2.5)
          .from("[data-mint-caption]", { y: 7, duration: 0.6, immediateRender: false }, 3.35);
      } else if (scene === "domain") {
        timeline
          .from("[data-domain-sheet]", { y: 18, rotation: -4, transformOrigin: "center", duration: 0.9, immediateRender: false }, 0)
          .from("[data-domain-line]", { strokeDashoffset: 1, duration: 0.9, ease: "none", immediateRender: false }, 0.3)
          .from("[data-domain-seal]", { scale: 0.8, rotation: -16, transformOrigin: "center", duration: 1.0, immediateRender: false }, 0.8);
      } else if (scene === "usage") {
        timeline
          .from("[data-usage-source]", { scale: 0.9, transformOrigin: "center", duration: 0.7, immediateRender: false }, 0)
          .from("[data-usage-line]", { strokeDashoffset: 1, duration: 1.2, stagger: 0.18, ease: "none", immediateRender: false }, 0.35)
          .from("[data-usage-result]", { x: -12, stagger: 0.15, duration: 0.75, immediateRender: false }, 1.2);
      } else {
        timeline
          .from("[data-review-sheet]", { x: -15, y: 12, rotation: -3, transformOrigin: "center", stagger: 0.12, duration: 0.9, immediateRender: false }, 0)
          .from("[data-review-stroke]", { strokeDashoffset: 1, duration: 0.8, stagger: 0.14, ease: "none", immediateRender: false }, 0.45)
          .from("[data-review-seal]", { scale: 0.86, rotation: 12, transformOrigin: "center", duration: 0.85, immediateRender: false }, 1.25);
      }
    });
    return () => media.revert();
  }, { scope: root, dependencies: [scene], revertOnUpdate: true });
  return root;
}

function CatEngraving({ ink = "currentColor" }: { ink?: string }) {
  return <g fill="none" stroke={ink} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-43-29-20-17c13-5 27-5 40 0l23-12v34c0 24-18 38-43 38S-43 29-43 5v-34Z" strokeWidth="5.3" />
    <path d="m-24 5 9 5m39-5-9 5M-8 25c5 4 11 4 16 0" strokeWidth="5" />
  </g>;
}

function Star({ x, y, size = 20 }: { x: number; y: number; size?: number }) {
  return <g transform={`translate(${x} ${y})`}>
    <path data-mint-star d={`M0 ${-size} C2 -3 3 -2 ${size} 0 C3 2 2 3 0 ${size} C-2 3 -3 2 ${-size} 0 C-3 -2 -2 -3 0 ${-size}Z`} fill="currentColor" />
  </g>;
}

function MintDisc({ x, y, fill, edge, id, crown = false }: { x: number; y: number; fill: string; edge: string; id: string; crown?: boolean }) {
  return <g transform={`translate(${x} ${y}) rotate(-17)`}>
    <g {...(crown ? { "data-mint-crown": true } : { "data-mint-disc": true })}>
      <path d="M-170 0c0-59.6 76.1-108 170-108S170-59.6 170 0v24c0 59.6-76.1 108-170 108S-170 83.6-170 24V0Z" fill={edge} stroke="#203223" strokeWidth="1.5" />
      <g stroke="#203223" strokeWidth="1.3" opacity=".42">
        {Array.from({ length: 23 }, (_, index) => {
          const angle = (index + 1) * Math.PI / 24;
          const cx = Math.cos(angle) * 168;
          const cy = Math.sin(angle) * 107;
          return <path key={index} d={`M${cx.toFixed(2)} ${cy.toFixed(2)}v23`} />;
        })}
      </g>
      <ellipse rx="170" ry="108" fill={fill} stroke="#203223" strokeWidth="1.5" />
      <ellipse rx="152" ry="94" fill="none" stroke="#203223" strokeWidth="1.1" opacity=".65" />
      <ellipse rx="143" ry="87" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity=".6" />
      {crown && <>
        <defs><path id={`${id}-rim`} d="M-133 2a133 78 0 1 1 266 0" /></defs>
        <text className={styles.rimText} fill="#2b4024"><textPath href={`#${id}-rim`} startOffset="50%" textAnchor="middle">MEOW LAB · BUILD SOMETHING GOOD</textPath></text>
        <g transform="translate(0 -49) scale(.52 .4)"><CatEngraving ink="#233b21" /></g>
        <text className={styles.million} x="0" y="42" fill="#182b1b" textAnchor="middle">1M</text>
        <text className={styles.creditText} x="0" y="67" fill="#2b4024" textAnchor="middle">AI CREDITS</text>
      </>}
    </g>
  </g>;
}

/** An original procedural mint: a registered domain becomes a credit grant after review. */
export function HeroMint({ className = "" }: ArtProps) {
  const root = useDrawingMotion("mint");
  const id = useId().replace(/:/g, "");
  return <div ref={root} className={`${styles.heroArt} ${className}`} data-illustration="meow-credit-mint">
    <svg viewBox="0 0 660 610" aria-hidden="true" focusable="false" className={styles.drawing}>
      <defs>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#edffab" /><stop offset=".45" stopColor="#daf871" /><stop offset="1" stopColor="#c2df55" /></linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="0"><stop stopColor="#9db94b" /><stop offset=".4" stopColor="#d6ed79" /><stop offset=".72" stopColor="#89a542" /><stop offset="1" stopColor="#c2df64" /></linearGradient>
        <linearGradient id={`${id}-ticket`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#30473a" /><stop offset="1" stopColor="#13241b" /></linearGradient>
        <radialGradient id={`${id}-shadow`}><stop stopColor="#293c20" stopOpacity=".16" /><stop offset="1" stopColor="#293c20" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="385" cy="487" rx="239" ry="87" fill={`url(#${id}-shadow)`} transform="rotate(-12 385 487)" />
      <g stroke="#cbd2c2" strokeWidth="1" fill="none" opacity=".55">
        <path d="m37 387 303 174 279-162M61 409l299-174 242 138M135 451 429 280M214 497l284-166M294 542l284-166" />
        <ellipse cx="387" cy="400" rx="232" ry="153" strokeDasharray="2 8" transform="rotate(-17 387 400)" />
      </g>
      <g transform="translate(55 82) rotate(-10 116 70)">
        <g data-mint-ticket>
          <path d="M0 0h244v130H0z" fill="#0a1710" transform="translate(0 7)" />
          <path d="M0 0h244v130H0z" fill={`url(#${id}-ticket)`} stroke="#102319" strokeWidth="1.4" />
          <path d="M16 18h212M16 106h212M196 18v88" fill="none" stroke="#75917b" strokeWidth=".9" opacity=".55" />
          <text className={styles.ticketOverline} x="18" y="42" fill="#bed0b8">REGISTERED DOMAIN</text>
          <text className={styles.ticketName} x="18" y="78" fill="#f5f8eb">your-domain</text>
          <text className={styles.ticketTld} x="207" y="78" fill="#d9f867" transform="rotate(-90 207 78)">.com</text>
          <path d="M18 119h54m6 0h9m7 0h24" stroke="#95ae90" strokeWidth="2" />
        </g>
      </g>
      <path d="M239 223C279 214 292 243 290 273c-2 30 17 53 49 59" fill="none" stroke="#b0bf97" strokeWidth="2" strokeDasharray="4 7" />
      <path data-mint-path pathLength="1" strokeDasharray="1" d="M239 223C279 214 292 243 290 273c-2 30 17 53 49 59" fill="none" stroke="#4a6b37" strokeWidth="2" />
      <MintDisc x={398} y={414} fill="#b7d467" edge={`url(#${id}-edge)`} id={id} />
      <MintDisc x={396} y={380} fill="#c7e46f" edge={`url(#${id}-edge)`} id={id} />
      <MintDisc x={390} y={345} fill="#d4ed7c" edge={`url(#${id}-edge)`} id={id} />
      <MintDisc x={376} y={270} fill={`url(#${id}-top)`} edge={`url(#${id}-edge)`} id={id} crown />
      <g fill="#37512c" color="#37512c">
        <Star x={563} y={183} size={23} />
        <Star x={195} y={362} size={12} />
        <Star x={575} y={461} size={12} />
      </g>
      <g data-mint-caption className={styles.artCaption} fill="#52634d">
        <path d="M95 470v29h87" stroke="#8d9b7d" fill="none" />
        <text x="98" y="522">FROM YOUR DOMAIN.</text>
        <text x="98" y="543">INTO YOUR NEXT IDEA.</text>
      </g>
    </svg>
  </div>;
}

export function DomainSeal({ className = "" }: ArtProps) {
  const root = useDrawingMotion("domain");
  const id = useId().replace(/:/g, "");
  return <div ref={root} className={`${styles.smallArt} ${className}`} data-illustration="domain-ownership">
    <svg viewBox="0 0 500 390" className={styles.drawing} aria-hidden="true" focusable="false">
      <defs><linearGradient id={`${id}-paper`} x1="0" x2="1" y1="0" y2="1"><stop stopColor="#fffef8" /><stop offset="1" stopColor="#e9eddf" /></linearGradient></defs>
      <g stroke="#a5b599" strokeWidth="1" opacity=".35" fill="none"><ellipse cx="250" cy="214" rx="204" ry="124" /><path d="M46 214h408M250 90v248" /></g>
      <g transform="rotate(-9 250 195)">
        <g data-domain-sheet>
          <path d="M104 68h272v252H104z" fill="#213828" opacity=".09" transform="translate(8 12)" />
          <path d="M104 68h272v252H104z" fill={`url(#${id}-paper)`} stroke="#9dab91" />
          <path d="M123 88h234v35H123z" fill="#eff2e7" />
          <text x="135" y="111" className={styles.smallLabel} fill="#596c50">DOMAIN OWNERSHIP</text>
          <text x="128" y="166" className={styles.domainName} fill="#1d3222">your-domain.com</text>
          <path d="M128 189h219M128 210h147M128 228h178" stroke="#b3bea5" strokeWidth="2" />
          <path d="M128 270h99m9 0h22M128 280h78" stroke="#839577" strokeWidth="2" />
          <path data-domain-line d="M128 189h219M128 210h147M128 228h178" pathLength="1" strokeDasharray="1" fill="none" stroke="#506e3d" strokeWidth="2" />
        </g>
      </g>
      <g transform="translate(366 282)">
        <g data-domain-seal>
          <path d="m0-61 9 6 11-3 7 9 11 1 4 10 10 5v12l7 8-4 11 3 11-8 8-1 11-11 4-5 10-12-1-9 7-10-5-11 3-8-8-11-1-4-11-10-5 1-12-7-9 5-10-3-11 8-8 1-11 11-4 5-10 12 1z" fill="#d9f867" stroke="#627f3a" strokeWidth="1.1" />
          <circle r="43" fill="none" stroke="#72923d" strokeDasharray="1 4" />
          <path d="m-22 0 14 15 31-33" fill="none" stroke="#233c21" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  </div>;
}

export function UsageBranches({ className = "" }: ArtProps) {
  const root = useDrawingMotion("usage");
  return <div ref={root} className={`${styles.usageArt} ${className}`} data-illustration="credit-possibilities">
    <svg viewBox="0 0 600 420" className={styles.drawing} aria-hidden="true" focusable="false">
      <g fill="none" stroke="#73896b" opacity=".45"><path d="M175 210h77c70 0 30-126 108-126h46M175 210h231M175 210h77c70 0 30 126 108 126h46" /><path d="M175 198h73c75 0 34-126 108-126h50M175 222h73c75 0 34 126 108 126h50" opacity=".35" /></g>
      <g fill="none" stroke="#d9f867" strokeWidth="2.5">
        <path data-usage-line d="M175 210h77c70 0 30-126 108-126h46" pathLength="1" strokeDasharray="1" />
        <path data-usage-line d="M175 210h231" pathLength="1" strokeDasharray="1" />
        <path data-usage-line d="M175 210h77c70 0 30 126 108 126h46" pathLength="1" strokeDasharray="1" />
      </g>
      <g transform="translate(121 210)">
        <g data-usage-source>
          <circle r="72" fill="#2d4434" stroke="#6a805c" />
          <circle r="61" fill="#d9f867" />
          <circle r="51" fill="none" stroke="#728d3d" strokeDasharray="1 5" />
          <text x="0" y="11" textAnchor="middle" className={styles.sourceMillion} fill="#1c321e">1M</text>
        </g>
      </g>
      <g data-usage-result transform="translate(417 42)">
        <path d="m0 10 35-10 35 10v57l-35 13L0 67V10Z" fill="#2f4736" stroke="#72896b" />
        <path d="m0 10 35 13 35-13M35 23v57M16 40l9 5m20 8 9-5" fill="none" stroke="#d9f867" strokeWidth="1.5" />
        <text x="90" y="43" className={styles.branchLabel} fill="#e9f0e2">Build</text>
      </g>
      <g data-usage-result transform="translate(417 170)">
        <circle cx="35" cy="40" r="33" fill="#2f4736" stroke="#72896b" />
        <path d="M14 40h42M35 18v44M21 24c15 9 15 23 0 32m28-32c-15 9-15 23 0 32" stroke="#d9f867" strokeWidth="1.3" fill="none" />
        <text x="90" y="47" className={styles.branchLabel} fill="#e9f0e2">Explore</text>
      </g>
      <g data-usage-result transform="translate(417 298)">
        <path d="m35 1 35 20v40L35 81 0 61V21L35 1Z" fill="#2f4736" stroke="#72896b" />
        <path d="M15 42h41m-8-18-9 18 9 18M26 24l9 18-9 18" fill="none" stroke="#d9f867" strokeWidth="1.5" />
        <text x="90" y="48" className={styles.branchLabel} fill="#e9f0e2">Create</text>
      </g>
    </svg>
  </div>;
}

export function ReviewStack({ className = "" }: ArtProps) {
  const root = useDrawingMotion("review");
  return <div ref={root} className={`${styles.smallArt} ${className}`} data-illustration="human-review">
    <svg viewBox="0 0 500 390" className={styles.drawing} aria-hidden="true" focusable="false">
      <g transform="translate(115 77) rotate(-10 140 130)">
        <g data-review-sheet><path d="M-14 26h267v242H-14z" fill="#d3dbc8" stroke="#a3b294" /></g>
        <g data-review-sheet><path d="M-6 13h267v242H-6z" fill="#e3e8d9" stroke="#a3b294" /></g>
        <g data-review-sheet>
          <path d="M2 0h267v242H2z" fill="#fafbf5" stroke="#a3b294" />
          <text x="26" y="38" className={styles.smallLabel} fill="#5c6c51">A PERSON. NOT A SCORE.</text>
          <path d="M26 54h218" stroke="#bac5ad" />
          <g fill="none" stroke="#c7d1bc" strokeWidth="1.2"><circle cx="34" cy="91" r="8" /><circle cx="34" cy="130" r="8" /><circle cx="34" cy="169" r="8" /></g>
          <g fill="#2c402a" className={styles.reviewLabel}><text x="56" y="97">Your domain</text><text x="56" y="136">Your idea</text><text x="56" y="175">A human review</text></g>
          <g fill="none" stroke="#6b8c37" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path data-review-stroke d="m29 90 4 4 7-8" pathLength="1" strokeDasharray="1" />
            <path data-review-stroke d="m29 129 4 4 7-8" pathLength="1" strokeDasharray="1" />
            <path data-review-stroke d="m29 168 4 4 7-8" pathLength="1" strokeDasharray="1" />
          </g>
          <path d="M26 211h86m9 0h26" stroke="#a5b497" strokeWidth="2" />
        </g>
      </g>
      <g transform="translate(366 284) rotate(9)">
        <g data-review-seal>
          <circle r="64" fill="#d9f867" stroke="#6b863f" />
          <circle r="54" fill="none" stroke="#6b863f" strokeDasharray="1 4" />
          <g transform="scale(.75)"><CatEngraving ink="#2c4926" /></g>
        </g>
      </g>
    </svg>
  </div>;
}
