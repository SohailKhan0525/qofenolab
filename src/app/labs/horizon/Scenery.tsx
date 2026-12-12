"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { createLake, lake } from "./lake";
import Landscape from "./Landscape";

function flock() {
  return [
    [8, 70, 20, -14],
    [57, 54, 14, -3],
    [82, 22, 19, 12],
    [110, 80, 12, 10],
    [149, 32, 26, -9],
    [182, 9, 12, 7],
    [224, 56, 14, -16],
  ];
}
export function Scenery({ night }: { night: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  const dayRef = useRef<HTMLCanvasElement>(null);
  const duskRef = useRef<HTMLCanvasElement>(null);
  const course = useRef<((distance: number) => void) | null>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: frame.current,
          start: "top top",
          end: "bottom top",
          onUpdate: ({ progress }) => course.current?.(progress),
        });
        return () => course.current?.(0);
      });
      return () => media.revert();
    },
    { scope: frame },
  );
  const prepare = useRef<((dark: boolean) => void) | null>(null);
  useEffect(() => {
    const box = frame.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const day = dayRef.current!,
      dusk = duskRef.current!;
    let worker: Worker | undefined,
      delay = 0,
      preload = 0,
      visible = true;
    let tween: gsap.core.Tween | undefined;
    let width = 0,
      height = 0,
      current = false,
      started = false,
      distance = 0;
    const progress = { t: 1 };
    const ready = new Map<boolean, (t: number, travel: number) => void>();
    const loading = new Set<boolean>();
    const bitmaps = new Map<boolean, ImageBitmap>();
    const paintActive = () => ready.get(current)?.(progress.t, distance);
    const settle = () => {
      tween?.kill();
      progress.t = 1;
      paintActive();
    };
    course.current = (travel) => {
      distance = travel;
      if (!document.hidden) paintActive();
    };
    const show = (
      dark: boolean,
      bitmap: ImageBitmap | OffscreenCanvas | HTMLCanvasElement,
    ) => {
      const el = dark ? dusk : day;
      const paint = createLake(el, bitmap, dark);
      if (!paint) return;
      ready.set(dark, paint);
      loading.delete(dark);
      paint(1, distance);
      el.dataset.ready = "true";
      if (
        dark === current &&
        !started &&
        visible &&
        !document.hidden &&
        !reduce.matches
      ) {
        started = true;
        progress.t = 0;
        tween = gsap.to(progress, {
          t: 1,
          duration: 4.45,
          ease: "sine.out",
          onUpdate: paintActive,
        });
      }
      if (!dark && worker)
        preload = window.setTimeout(() => {
          if (visible && !document.hidden) request(true);
        }, 1600);
      if (ready.size === 2) {
        worker?.terminate();
        worker = undefined;
      }
    };
    function renderLocally(dark: boolean) {
      // Constrain the synchronous fallback on older mobile browsers.
      const scale = Math.min(1, 1050 / width);
      const image = lake(
        Math.round(width * scale),
        Math.round(height * scale),
        dark,
      );
      show(dark, image);
    }
    function request(dark: boolean) {
      if (!width || ready.has(dark) || loading.has(dark)) return;
      loading.add(dark);
      if (worker) worker.postMessage({ w: width, h: height, night: dark });
      else renderLocally(dark);
    }
    function clear() {
      tween?.kill();
      worker?.terminate();
      worker = undefined;
      clearTimeout(preload);
      for (const bitmap of bitmaps.values()) bitmap.close();
      bitmaps.clear();
      ready.clear();
      loading.clear();
    }
    function draw() {
      const w = box.clientWidth,
        h = box.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(1.55, devicePixelRatio || 1, 2060 / w, 1500 / h);
      if (width === Math.round(w * ratio) && height === Math.round(h * ratio))
        return;
      clear();
      width = Math.round(w * ratio);
      height = Math.round(h * ratio);
      if (
        typeof OffscreenCanvas !== "undefined" &&
        typeof Worker !== "undefined"
      ) {
        try {
          worker = new Worker(new URL("./paint.worker.ts", import.meta.url), {
            type: "module",
          });
          worker.onmessage = ({
            data,
          }: {
            data: { bitmap: ImageBitmap; night: boolean };
          }) => {
            bitmaps.set(data.night, data.bitmap);
            show(data.night, data.bitmap);
          };
          worker.onerror = (event) => {
            event.preventDefault();
            worker?.terminate();
            worker = undefined;
            for (const dark of [...loading]) renderLocally(dark);
          };
        } catch {
          worker = undefined;
        }
      }
      request(current);
      if (current) request(false);
    }
    prepare.current = (dark) => {
      if (current !== dark) {
        settle();
        current = dark;
        paintActive();
      }
      request(dark);
    };
    const resize = new ResizeObserver(() => {
      clearTimeout(delay);
      delay = window.setTimeout(draw, 165);
    });
    const check = () => {
      if (document.hidden || reduce.matches || !visible) settle();
      else paintActive();
    };
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      check();
    });
    const initialBounds = box.getBoundingClientRect();
    visible = initialBounds.bottom > 0 && initialBounds.top < innerHeight;
    distance = reduce.matches
      ? 0
      : Math.max(0, Math.min(1, -initialBounds.top / initialBounds.height));
    draw();
    resize.observe(box);
    watch.observe(box);
    document.addEventListener("visibilitychange", check);
    reduce.addEventListener("change", check);
    return () => {
      clear();
      clearTimeout(delay);
      resize.disconnect();
      watch.disconnect();
      reduce.removeEventListener("change", check);
      document.removeEventListener("visibilitychange", check);
      prepare.current = null;
      course.current = null;
    };
  }, []);
  useEffect(() => prepare.current?.(night), [night]);
  return (
    <div
      className="hz-frame"
      ref={frame}
      aria-hidden="true"
      data-illustration="lake"
    >
      <div className="hz-depth">
        <div className="hz-film">
          <Landscape />
          <canvas ref={dayRef} />
        </div>
        <div className="hz-film hz-evening">
          <Landscape night />
          <canvas ref={duskRef} />
        </div>
      </div>
      <div className="hz-birds">
        <svg viewBox="0 0 250 100" aria-hidden="true" fill="currentColor">
          {flock().map(([x, y, s, r]) => (
            <g
              key={x}
              transform={
                "translate(" +
                x +
                " " +
                y +
                ") rotate(" +
                r +
                ") scale(" +
                s / 24 +
                ")"
              }
            >
              <g className="hz-wings">
                <path d="M-12 -4 Q-4 -4 0 1 Q4 -5 12 -4 Q5 -3 1 3 L0 4 -1 3 Q-4 -1 -12 -4" />
              </g>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
