"use client";
import { type ReactNode, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Sunburst } from "./Marks";

// The outer plane tracks the light. The scroll timeline owns each inner object.
function Study({
  name,
  children,
}: {
  name: "notebook" | "letter" | "compass";
  children: ReactNode;
}) {
  const scene = useRef<HTMLElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const face = scene.current!;
      const tilt = plane.current!;
      const glint = tilt.querySelector(".hz-glint")!;
      const light = face.querySelector(".hz-window-light")!;
      const follow = { duration: 0.66, ease: "power3.out" };
      const pitch = gsap.quickTo(tilt, "rotationX", follow);
      const yaw = gsap.quickTo(tilt, "rotationY", follow);
      const gleam = gsap.quickTo(glint, "xPercent", follow);
      const cast = gsap.quickTo(light, "xPercent", {
        ...follow,
        duration: 1.1,
      });
      function change(x: number, y: number) {
        yaw(11 * x);
        pitch(-9 * y);
        gleam(x * 17 - y * 8);
        cast(-x * 2.5);
      }
      function track(e: PointerEvent) {
        if (e.pointerType === "touch") return;
        const rect = face.getBoundingClientRect();
        change(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          ((e.clientY - rect.top) / rect.height) * 2 - 1,
        );
      }
      function reset() {
        change(0, 0);
      }
      face.addEventListener("pointermove", track);
      face.addEventListener("pointerleave", reset);
      face.addEventListener("pointercancel", reset);
      return () => {
        face.removeEventListener("pointermove", track);
        face.removeEventListener("pointerleave", reset);
        face.removeEventListener("pointercancel", reset);
      };
    },
    { scope: scene },
  );
  return (
    <figure
      ref={scene}
      className={"hz-object hz-" + name}
      aria-hidden="true"
      data-illustration={name}
    >
      <div className="hz-window-light" />
      <div ref={plane} className="hz-study">
        {children}
      </div>
    </figure>
  );
}

export function Notebook() {
  return (
    <Study name="notebook">
      <div className="hz-paper-stack">
        <div className="hz-ribbon" />
        {Array.from({ length: 7 }, (_, i) => (
          <div
            key={i}
            className="hz-leaves"
            style={{
              transform: "translateZ(" + (0.12 + i * 0.088).toFixed(3) + "em)",
            }}
          />
        ))}
        <div className="hz-note">
          <span className="hz-clip" />
          <span className="hz-glint" />
          <div>
            <Sunburst /> Meeting notes <span>01</span>
          </div>
          <div className="hz-notes-body">
            <span>Checkout review</span>
            <span>
              We <b>agreed to test</b> the new
            </span>
            <span>
              checkout on <b>Friday.</b>
            </span>
            <span>
              Maya <b>suggested</b> launching
            </span>
            <span>Monday if the test goes well.</span>
            <svg viewBox="0 0 240 32" fill="none" aria-hidden="true">
              <circle cx="205" cy="19" r="14" fill="#ce532b" />
              <path
                d="M0 22 26 9 37 14 54 5 81 20 95 16 128 23 158 14 179 18 197 9 225 22 240 7V32H0Z"
                fill="#b0b09a"
              />
              <path
                d="M0 24 35 15 55 21 72 19 86 23 98 20 129 27 169 21 190 24 210 17 218 21 240 15V32H0Z"
                fill="#5b7163"
              />
            </svg>
          </div>
          <svg viewBox="0 0 100 36" aria-hidden="true">
            <path
              d="M83 3C61 0 0 2 2 18S89 39 97 17Q99 9 73 7"
              stroke="#b33318"
              strokeWidth="2"
              fill="none"
              pathLength="1"
            />
          </svg>
        </div>
      </div>
    </Study>
  );
}
export function Letter() {
  return (
    <Study name="letter">
      <div className="hz-envelope">
        <div className="hz-fold" />
        <div className="hz-sheet">
          <span className="hz-glint" />
          <Sunburst />
          <strong>Hi Maya,</strong>
          Could you check the figures
          <br />
          in the draft before Friday?
          <div className="hz-writing-line" />
          <div className="hz-postmark">QOFENO &nbsp; • &nbsp; 02</div>
        </div>
        <div className="hz-flaps" />
        <div className="hz-seal">
          <Sunburst />
        </div>
      </div>
    </Study>
  );
}
export function Compass() {
  return (
    <Study name="compass">
      <div className="hz-watch">
        <div className="hz-loop" />
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            className="hz-bezel"
            style={{ transform: "translateZ(" + (0.11 * i).toFixed(2) + "em)" }}
          />
        ))}
        <div className="hz-face">
          <svg viewBox="0 0 300 300" aria-hidden="true">
            {Array.from({ length: 120 }, (_, i) => (
              <path
                key={i}
                d={"M150 9v" + (i % 10 === 0 ? 16 : i % 5 === 0 ? 11 : 6)}
                stroke={i % 30 === 0 ? "#d84c24" : "#615e4f"}
                strokeWidth={i % 5 === 0 ? 2 : 0.75}
                transform={"rotate(" + i * 3 + " 150 150)"}
              />
            ))}
            <g
              fontFamily="Georgia,serif"
              fill="#27312a"
              textAnchor="middle"
              fontSize="19"
            >
              <text x="150" y="46" fill="#b02e19">
                N
              </text>
              <text x="150" y="267">
                S
              </text>
              <text x="39" y="157">
                W
              </text>
              <text x="261" y="157">
                E
              </text>
            </g>
            <circle
              cx="150"
              cy="150"
              r="80"
              stroke="#726b59"
              strokeWidth=".7"
              fill="none"
            />
            {Array.from(
              { length: 24 },
              (_, i) =>
                i % 6 !== 0 && (
                  <text
                    key={i}
                    transform={"rotate(" + i * 15 + " 150 150)"}
                    x="150"
                    y="35"
                    textAnchor="middle"
                    fontSize="8.75"
                    letterSpacing=".35"
                    fill="#71654f"
                  >
                    {i * 15}
                  </text>
                ),
            )}
            <circle
              cx="150"
              cy="150"
              r="98"
              stroke="#907142"
              strokeDasharray="1 4.13"
              fill="none"
            />
            <circle
              cx="150"
              cy="150"
              r="100.5"
              stroke="#b79e77"
              strokeWidth=".6"
              fill="none"
            />
            <circle
              cx="150"
              cy="150"
              r="143"
              stroke="#64583c"
              strokeWidth="1"
              fill="none"
            />
            {Array.from({ length: 8 }, (_, i) => (
              <g key={i} transform={"rotate(" + i * 45 + " 150 150)"}>
                <path
                  d={"M150 " + (i % 2 ? 80 : 56) + "L162 132L150 150Z"}
                  fill="#595949"
                />
                <path
                  d={"M150 " + (i % 2 ? 80 : 56) + "L138 132L150 150Z"}
                  fill="#c8bda3"
                />
              </g>
            ))}
          </svg>
          <div className="hz-needle">
            <span />
            <span />
          </div>
          <div className="hz-pivot" />
          <div className="hz-compass-glass">
            <span className="hz-glint" />
          </div>
        </div>
      </div>
    </Study>
  );
}
