"use client";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type KeyboardEvent,
} from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { Panel, studio } from "./studio";
import { Icon } from "./Marks";
import Landscape from "./Landscape";

type Engine = ReturnType<typeof studio>;

function panoramas(signal: AbortSignal) {
  const size = 960;
  return new Promise<HTMLCanvasElement[]>((resolve, reject) => {
    const views: HTMLCanvasElement[] = [];
    let worker: Worker | undefined;
    const close = () => worker?.terminate();
    signal.addEventListener("abort", close, { once: true });
    function copy(source: CanvasImageSource) {
      if (signal.aborted) return;
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = size;
      canvas.getContext("2d")!.drawImage(source, 0, 0, size, size);
      views.push(canvas);
      if (views.length === 2) {
        close();
        resolve(views);
      }
    }
    async function local() {
      close();
      views.length = 0;
      try {
        const { lake } = await import("./lake");
        for (const night of [false, true]) {
          if (signal.aborted) return;
          copy(lake(610, 610, night));
        }
      } catch (error) {
        reject(error);
      }
    }
    if (!window.OffscreenCanvas || !window.Worker) {
      void local();
      return;
    }
    try {
      worker = new Worker(new URL("./paint.worker.ts", import.meta.url), {
        type: "module",
      });
      worker.onmessage = ({ data }) => {
        copy(data.bitmap);
        data.bitmap.close();
      };
      worker.onerror = (event) => {
        event.preventDefault();
        void local();
      };
      for (const night of [false, true])
        worker.postMessage({ w: size, h: size, night });
    } catch {
      void local();
    }
  });
}

const tau = 2 * Math.PI;
const home = -0.48;

export function Scenery({
  night,
  paused,
  spin,
  onReady,
}: {
  night: boolean;
  paused: boolean;
  spin: number;
  onReady: (available: boolean) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const zone = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [angle, angleLabel] = useState(0);
  const [restore, reset] = useState(0);
  const pose = useRef({
    rotation: 0,
    night: 0,
    scroll: 0,
    x: 0,
    y: 0,
    paused: false,
    dragging: false,
  });
  const drag = useRef({ start: 0, initial: 0 });
  const turn = useRef<gsap.core.Tween | null>(null);
  const wake = useRef(() => {});

  function bearing(value: number) {
    pose.current.rotation = value;
    angleLabel(Math.round(360 * ((((value / tau) % 1) + 1) % 1)) % 360);
    wake.current();
  }
  function animate(target: number, duration: number) {
    turn.current?.kill();
    const view = pose.current;
    turn.current = gsap.to(view, {
      rotation: target,
      duration,
      ease: "power2.inOut",
      onUpdate: () => bearing(view.rotation),
    });
  }
  useEffect(() => {
    if (spin > 0) animate(pose.current.rotation + tau, 2.75);
  }, [spin]);
  useEffect(() => {
    pose.current.paused = paused;
    if (paused) turn.current?.kill();
    wake.current();
  }, [paused]);
  useEffect(() => {
    const transition = gsap.to(pose.current, {
      night: night ? 1 : 0,
      duration: 1.2,
      ease: "power2.inOut",
      onUpdate: () => wake.current(),
    });
    return () => {
      transition.kill();
    };
  }, [night]);
  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: zone.current!.closest("section")!,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => {
          pose.current.scroll = self.progress;
          wake.current();
        },
      });
    },
    { scope: zone },
  );

  useEffect(() => {
    const screen = canvas.current!,
      area = zone.current!;
    const signal = new AbortController();
    let engine: Engine | undefined,
      loop = 0,
      visible = true,
      clock = 0,
      last = 0,
      initial = -0.58,
      dirty = true;
    let yaw = 0,
      horizontal = 0,
      vertical = 0;
    const view = pose.current;
    function stop() {
      cancelAnimationFrame(loop);
      loop = last = 0;
    }
    function schedule() {
      if (
        !loop &&
        engine &&
        visible &&
        !document.hidden &&
        !signal.signal.aborted
      )
        loop = requestAnimationFrame(tick);
    }
    function tick(now: number) {
      loop = 0;
      const dt = last ? Math.min(0.09, (now - last) / 1000) : 0.016;
      if (dt < 0.025 && !dirty) {
        schedule();
        return;
      }
      last = now;
      if (!view.paused) {
        clock += dt;
        initial *= Math.exp(-dt * 2.15);
      }
      const smooth = 1 - Math.exp(-dt * 6);
      horizontal += (view.x - horizontal) * smooth;
      vertical += (view.y - vertical) * smooth;
      yaw +=
        (view.rotation - yaw) * (view.dragging ? 0.82 : 1 - Math.exp(-dt * 15));
      const angle =
        home +
        yaw -
        horizontal * 0.16 +
        initial +
        0.076 * Math.sin(clock * 0.65) +
        view.scroll * 1.98;
      engine?.draw(clock, view.night, horizontal, vertical, angle);
      dirty = false;
      if (
        !view.paused ||
        Math.abs(yaw - view.rotation) +
          Math.abs(view.x - horizontal) +
          Math.abs(view.y - vertical) >
          0.001
      )
        schedule();
      else last = 0;
    }
    wake.current = () => {
      dirty = true;
      schedule();
    };
    const resize = new ResizeObserver(() => {
      engine?.resize();
      wake.current();
    });
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else stop();
    });
    const sync = () => {
      if (document.hidden) stop();
      else schedule();
    };
    const lost = (e: Event) => {
      e.preventDefault();
      stop();
      visible = false;
      setReady(false);
      onReady(false);
    };
    const restored = () => reset((n) => n + 1);
    function pointer(e: globalThis.PointerEvent) {
      if (e.pointerType === "touch" || view.dragging || view.paused || !visible)
        return;
      const b = area.getBoundingClientRect();
      view.x = gsap.utils.clamp(-1, 1, ((e.clientX - b.x) / b.width) * 2 - 1);
      view.y = gsap.utils.clamp(-1, 1, ((e.clientY - b.y) / b.height) * 2 - 1);
    }
    const hero = area.closest("section")!;
    hero.addEventListener("pointermove", pointer);
    document.addEventListener("visibilitychange", sync);
    screen.addEventListener("webglcontextlost", lost);
    screen.addEventListener("webglcontextrestored", restored);
    viewport.observe(area);
    resize.observe(area);
    async function init() {
      if (
        !screen.getContext("webgl2", {
          alpha: true,
          premultipliedAlpha: false,
          powerPreference: "low-power",
        })
      ) {
        onReady(false);
        return;
      }
      const [{ studio }, data, [day, dusk]] = await Promise.all([
        import("./studio"),
        fetch("/labs/horizon/yacht.json", { signal: signal.signal }).then(
          async (res) => {
            if (!res.ok) throw new Error("Missing model");
            return (await res.json()) as Panel[];
          },
        ),
        panoramas(signal.signal),
      ]);
      if (signal.signal.aborted) return;
      engine = studio(screen, data, day, dusk);
      engine.draw(0, view.night, 0, 0, home + initial);
      setReady(true);
      onReady(true);
      schedule();
    }
    init().catch(() => {
      if (!signal.signal.aborted) {
        setReady(false);
        onReady(false);
      }
    });
    return () => {
      signal.abort();
      stop();
      wake.current = () => {};
      turn.current?.kill();
      viewport.disconnect();
      resize.disconnect();
      hero.removeEventListener("pointermove", pointer);
      document.removeEventListener("visibilitychange", sync);
      screen.removeEventListener("webglcontextlost", lost);
      screen.removeEventListener("webglcontextrestored", restored);
      engine?.dispose();
    };
  }, [onReady, restore]);

  function begin(e: PointerEvent<HTMLDivElement>) {
    if (!ready || e.button !== 0 || !e.isPrimary) return;
    turn.current?.kill();
    e.currentTarget.setPointerCapture(e.pointerId);
    pose.current.dragging = true;
    drag.current = { start: e.clientX, initial: pose.current.rotation };
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    if (!pose.current.dragging || !e.isPrimary) return;
    bearing(
      drag.current.initial +
        (tau * (e.clientX - drag.current.start)) / e.currentTarget.clientWidth,
    );
  }
  function end() {
    pose.current.dragging = false;
  }
  function keyboard(e: KeyboardEvent<HTMLDivElement>) {
    const value = pose.current.rotation;
    const step = tau / 24;
    if (e.key === "Home" || e.key === "End")
      animate(Math.round(value / tau) * tau, 0.56);
    else if (e.key === "ArrowRight" || e.key === "ArrowUp")
      animate(value + step, 0.24);
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown")
      animate(value - step, 0.24);
    else return;
    e.preventDefault();
  }
  return (
    <div className="hz-world">
      <div className="hz-float">
        <div aria-hidden="true" className="hz-ground" />
        <div
          ref={zone}
          className="hz-orbit"
          data-rendered={ready}
          role={ready ? "slider" : "img"}
          tabIndex={ready ? 0 : undefined}
          aria-label={
            ready
              ? "Rotate the yacht. Use arrow keys or drag. Home resets the view."
              : "A sailing yacht inside a glass globe"
          }
          aria-valuemin={ready ? 0 : undefined}
          aria-valuemax={ready ? 359 : undefined}
          aria-valuenow={ready ? angle : undefined}
          aria-valuetext={ready ? angle + " degrees" : undefined}
          onPointerDown={begin}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
          onLostPointerCapture={end}
          onKeyDown={keyboard}
        >
          <div
            className="hz-crystal"
            data-illustration="lake"
            aria-hidden="true"
          >
            <Landscape globe night={night} />
            <canvas ref={canvas} data-ready={ready} />
            <svg aria-hidden="true" viewBox="0 0 500 500" className="hz-gulls">
              {[
                [115, 164, 1],
                [141, 139, 0.7],
                [166, 157, 0.56],
                [368, 108, 0.7],
                [391, 123, 1.13],
              ].map(([x, y, s], i) => (
                <g
                  key={x}
                  transform={
                    "translate(" +
                    x +
                    " " +
                    y +
                    ") scale(" +
                    s +
                    ") rotate(" +
                    (i % 2 === 0 ? -8 : 10) +
                    ")"
                  }
                >
                  <path
                    style={{ animationDelay: -i * 0.27 + "s" }}
                    d="M-9 -3Q-4 -3 0 1Q3 -3 9 -3Q3 -2 0 3Q-4 -2 -9 -3Z"
                  />
                </g>
              ))}
            </svg>
          </div>
        </div>
        {ready && (
          <div className="hz-hint">
            <Icon name="orbit" />
            Drag to rotate
          </div>
        )}
      </div>
    </div>
  );
}
