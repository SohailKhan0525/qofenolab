"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ReelDrawing, ReelGround } from "@/illustrations/BuildspoolReel";
import styles from "./Hero.module.css";

type ReelControls = { setTurn: (radians: number) => void; destroy: () => void };
const finePointerMotion = "(min-width: 850px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const fragments = [
  { file: "index.html", source: '<main class="site">' },
  { file: "site.css", source: ".site { display: grid; }" },
  { file: "index.html", source: "<footer>Contact</footer>" },
];

// Position real, selectable HTML characters on the same cubic as the loose filament.
function onThread(t: number) {
  const u = 1 - t;
  const x = u*u*u*420 + 3*u*u*t*479 + 3*u*t*t*515 + t*t*t*599;
  const y = u*u*u*415 + 3*u*u*t*429 + 3*u*t*t*382 + t*t*t*387;
  const dx = u*u*59 + 2*u*t*36 + t*t*84;
  const dy = u*u*14 - 2*u*t*47 + t*t*5;
  return {
    left: `${x / 640 * 100}%`,
    top: `${y / 480 * 100}%`,
    transform: `rotate(${Math.atan2(dy, dx)}rad)`,
  };
}
function Arrow() {
  return <svg viewBox="0 0 22 22" width="17" height="17" fill="none" aria-hidden="true"><path d="M3 11h15M12 5l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const artwork = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const code = useRef<HTMLElement>(null);
  const renderer = useRef<ReelControls | null>(null);
  const angle = useRef(0);
  const turnCount = useRef(0);
  const position = useRef(0);
  const rotorTween = useRef<gsap.core.Tween | undefined>(undefined);
  const [slot, setSlot] = useState(0);
  const [interactive, setInteractive] = useState(false);
  const fragment = fragments[slot];
  const paintThread = () => {
    const glyphs = code.current?.children;
    if (!glyphs) return;
    Array.from(glyphs).forEach((node, i) => {
      Object.assign((node as HTMLElement).style, onThread(.06 + i * .033 + position.current * .105));
    });
  };
  const paintTurn = (value: number) => {
    angle.current = value;
    renderer.current?.setTurn(value);
    artwork.current?.querySelector("[data-face]")?.setAttribute("transform", `rotate(${value * 180 / Math.PI})`);
    paintThread();
  };
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-hero-enter]", { y: 13, duration: .65, stagger: .075, clearProps: "transform" });
      const scroll = { value: 0 };
      gsap.to(scroll, { value: 1, ease: "none", onUpdate: () => {
        position.current = scroll.value;
        paintThread();
      }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 8%", scrub: .36 } });
    });
    media.add(finePointerMotion, () => {
      const plate = artwork.current;
      const stage = plate?.parentElement;
      if (!plate || !stage) return;
      const moveX = gsap.quickTo(plate, "x", { duration: .43, ease: "power2.out" });
      const moveY = gsap.quickTo(plate, "y", { duration: .43, ease: "power2.out" });
      const aim = (e: PointerEvent) => {
        const bounds = stage.getBoundingClientRect();
        moveX(((e.clientX - bounds.left) / bounds.width - .5) * 10);
        moveY(((e.clientY - bounds.top) / bounds.height - .5) * 7);
      };
      const center = () => { moveX(0); moveY(0); };
      stage.addEventListener("pointermove", aim);
      stage.addEventListener("pointerleave", center);
      return () => { stage.removeEventListener("pointermove", aim); stage.removeEventListener("pointerleave", center); };
    });
    return () => { media.revert(); rotorTween.current?.kill(); };
  }, { scope: root });
  const { contextSafe } = useGSAP({ scope: root });

  useEffect(() => {
    setInteractive(true);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let generation = 0;
    function mount() {
      const request = ++generation;
      renderer.current?.destroy();
      renderer.current = null;
      artwork.current?.removeAttribute("data-webgl");
      if (motion.matches) return;
      void import("@/illustrations/buildspool/reelGL").then(({ mountReel }) => {
        if (request !== generation || !canvas.current) return;
        renderer.current = mountReel(canvas.current, () => artwork.current?.setAttribute("data-webgl", ""));
        renderer.current?.setTurn(angle.current);
      }).catch(() => { artwork.current?.removeAttribute("data-webgl"); });
    }
    const surface = canvas.current;
    const contextLost = () => { artwork.current?.removeAttribute("data-webgl"); };
    surface?.addEventListener("webglcontextlost", contextLost);
    motion.addEventListener("change", mount);
    mount();
    return () => {
      generation++;
      motion.removeEventListener("change", mount);
      surface?.removeEventListener("webglcontextlost", contextLost);
      renderer.current?.destroy();
      renderer.current = null;
    };
  }, []);
  useEffect(() => { paintThread(); }, [slot]);

  const turn = contextSafe(() => {
    turnCount.current += 1;
    const goal = turnCount.current * Math.PI * .58;
    setSlot(turnCount.current % fragments.length);
    rotorTween.current?.kill();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { paintTurn(goal); return; }
    const driver = { angle: angle.current };
    rotorTween.current = gsap.to(driver, { angle: goal, duration: .82, ease: "power2.inOut", onUpdate: () => paintTurn(driver.angle) });
  });

  return <section ref={root} className={styles.hero} aria-labelledby="buildspool-title">
    <div className={`bs-container ${styles.grid}`}>
      <div className={styles.copy}>
        <p data-hero-enter className={styles.intro}>AI builder <span aria-hidden="true" /> In development</p>
        <h1 id="buildspool-title" data-hero-enter><span>Build a site.</span> <span>Keep the source.</span></h1>
        <p className={styles.lead} data-hero-enter>Shape a web app or business site from a brief. Buildspool pairs reusable starters with the freedom to choose your model and keep every file.</p>
        <div className={styles.actions} data-hero-enter>
          <a href="#walkthrough" className={styles.primary}>Try the walkthrough <Arrow /></a>
          <a href="#license" className={styles.secondary}>$19 lifetime license</a>
        </div>
      </div>
      <figure className={styles.instrument} aria-label="An interactive reel wound with copper-red source filament">
        <div className={styles.stage} ref={artwork}>
          <div className={styles.ground}><ReelGround /></div>
          <div className={styles.poster}><ReelDrawing /></div>
          <canvas className={styles.webgl} ref={canvas} aria-hidden="true" />
          <code className={styles.thread} ref={code} aria-hidden="true">
            {Array.from(fragment.source).map((letter, i) => <span key={i} style={onThread(.06 + i * .033)}>{letter}</span>)}
          </code>
        </div>
        <figcaption className={styles.controls}>
          <button type="button" hidden={!interactive} onClick={turn}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M15.8 6a6.6 6.6 0 1 0 .4 7M15.8 2.6v3.8H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Turn the reel
          </button>
          <span className={styles.filename}>{fragment.file}</span>
          <output className={styles.srOnly} aria-live="polite">{fragment.source}</output>
        </figcaption>
      </figure>
    </div>
  </section>;
}
