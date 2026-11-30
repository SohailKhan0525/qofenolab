"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ReelDrawing, ReelGround, looseStrand } from "@/illustrations/BuildspoolReel";
import { useProject } from "@/lib/buildspool/ProjectContext";
import styles from "./Hero.module.css";

type ReelControls = { setTurn: (radians: number) => void; destroy: () => void };
const finePointerMotion = "(min-width: 850px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const sourceTags = ["title", "h1", "footer"] as const;
const stillWire = looseStrand();

type Device = Navigator & {
  deviceMemory?: number;
  connection?: EventTarget & { saveData?: boolean; effectiveType?: string };
};

function Arrow() {
  return <svg viewBox="0 0 22 22" width="17" height="17" fill="none" aria-hidden="true"><path d="M3 11h15M12 5l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const artwork = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const code = useRef<HTMLElement>(null);
  const shortCode = useRef<HTMLElement>(null);
  const renderer = useRef<ReelControls | null>(null);
  const angle = useRef(0);
  const turnCount = useRef(0);
  const position = useRef(0);
  const wire = useRef<SVGPathElement>(null);
  const rotorTween = useRef<gsap.core.Tween | undefined>(undefined);
  const [slot, setSlot] = useState(0);
  const [interactive, setInteractive] = useState(false);
  const { html, fileName } = useProject();
  const tag = sourceTags[slot];
  const opening = `<${tag}>`;
  const start = html.indexOf(opening);
  const close = `</${tag}>`;
  const end = html.indexOf(close, start + opening.length);
  const source = start >= 0 && end >= 0 ? html.slice(start, end + close.length) : "";
  const filament = Array.from(source.slice(0, source.indexOf(close))).slice(0, 21);
  const paintThread = () => {
    const feed = angle.current + position.current * .68;
    const strand = looseStrand(feed);
    wire.current?.setAttribute("d", strand.path);
    const glyphs = code.current?.children;
    if (!glyphs) return;
    const advance = .06 * (1 - Math.cos(feed));
    if (shortCode.current) shortCode.current.style.transform = strand.glyph(.2 + advance);
    for (let i = 0; i < glyphs.length; i++) {
      (glyphs[i] as HTMLElement).style.transform = strand.glyph(.03 + i * .04 + advance);
    }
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
    const device = navigator as Device;
    const surface = canvas.current;
    const plate = artwork.current;
    if (!surface || !plate) return;
    let generation = 0;
    let near = false;
    let attempted = false;

    function sync() {
      const constrained = device.connection?.saveData || device.connection?.effectiveType === "slow-2g"
        || (device.deviceMemory !== undefined && device.deviceMemory <= 2);
      if (motion.matches || constrained) {
        generation++;
        attempted = false;
        renderer.current?.destroy();
        renderer.current = null;
        plate?.removeAttribute("data-webgl");
        return;
      }
      if (!near || document.hidden || attempted) return;
      attempted = true;
      const request = ++generation;
      void import("@/illustrations/buildspool/reelGL").then(({ mountReel }) => {
        if (request !== generation || !surface) return;
        if (!near || document.hidden) { attempted = false; return; }
        renderer.current = mountReel(surface, () => plate?.setAttribute("data-webgl", ""));
        renderer.current?.setTurn(angle.current);
      }).catch(() => { if (request === generation) plate?.removeAttribute("data-webgl"); });
    }
    const observer = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      sync();
    }, { rootMargin: "80px" });
    const contextLost = () => plate.removeAttribute("data-webgl");
    observer.observe(plate);
    surface.addEventListener("webglcontextlost", contextLost);
    motion.addEventListener("change", sync);
    device.connection?.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      generation++;
      observer.disconnect();
      surface.removeEventListener("webglcontextlost", contextLost);
      motion.removeEventListener("change", sync);
      device.connection?.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      renderer.current?.destroy();
      renderer.current = null;
    };
  }, []);
  useEffect(() => { paintThread(); }, [source]);

  const turn = contextSafe(() => {
    turnCount.current += 1;
    const goal = turnCount.current * Math.PI * .58;
    setSlot(turnCount.current % sourceTags.length);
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
        <p className={styles.lead} data-hero-enter>Turn a brief into a business site, a product launch, or a tool of your own. Choose your AI model and take the finished files to any host.</p>
        <div className={styles.actions} data-hero-enter>
          <a href="#walkthrough" className={styles.primary}>Try the walkthrough <Arrow /></a>
          <a href="#license" className={styles.secondary}>$19 lifetime license</a>
        </div>
      </div>
      <figure className={styles.instrument} aria-label="An interactive reel wound with copper-red source filament">
        <div className={styles.stage} ref={artwork}>
          <div className={styles.ground}><ReelGround wire={wire} /></div>
          <div className={styles.poster}><ReelDrawing /></div>
          <canvas className={styles.webgl} ref={canvas} aria-hidden="true" />
          <code className={styles.thread} ref={code} aria-hidden="true">
            {filament.map((letter, i) => <span key={i} style={{ transform: stillWire.glyph(.03 + i * .04) }}>{letter}</span>)}
          </code>
          <code className={styles.shortThread} ref={shortCode} style={{ transform: stillWire.glyph(.2) }} aria-hidden="true">{opening}</code>
        </div>
        <figcaption className={styles.controls}>
          <button type="button" hidden={!interactive} onClick={turn}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M15.8 6a6.6 6.6 0 1 0 .4 7M15.8 2.6v3.8H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Turn the reel
          </button>
          <div className={styles.readout}>
            <span className={styles.filename} title={fileName}>{fileName}</span>
            <output aria-live="polite" aria-atomic="true" title={source}>{source}</output>
          </div>
        </figcaption>
      </figure>
    </div>
  </section>;
}
