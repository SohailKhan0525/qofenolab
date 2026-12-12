"use client";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { gsap, useGSAP, ScrollTrigger, reduceMotion } from "@/lib/gsap";

export default function Motion({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const root = main.current!;
      const media = gsap.matchMedia();
      const normal = "(prefers-reduced-motion: no-preference)";
      const q = gsap.utils.selector(root);
      const uses = root.querySelector<HTMLElement>(".hz-uses")!;
      const questions = root.querySelector<HTMLElement>(".hz-questions")!;
      let refresh = 0;
      const resize = new ResizeObserver(() => {
        clearTimeout(refresh);
        refresh = window.setTimeout(() => ScrollTrigger.refresh(), 90);
      });
      resize.observe(questions);
      media.add(
        normal,
        () => {
          const opening = gsap.timeline();
          opening
            .from(
              ".hz-head .hz-sunburst",
              { rotation: -45, transformOrigin: "center", duration: 1 },
              0,
            )
            .from(
              ".hz-intro .hz-kicker,.hz-intro h1>span,.hz-intro h1 em,.hz-intro p",
              { opacity: 0.24, y: 22, duration: 0.88, stagger: 0.08 },
              0,
            )
            .from(
              ".hz-birds svg",
              { x: -84, y: 18, duration: 4.32, ease: "power2.out" },
              0,
            )
            .from(
              ".hz-wings",
              {
                scaleY: -0.66,
                transformOrigin: "50% 90%",
                duration: 0.37,
                repeat: 8,
                yoyo: true,
                ease: "sine.inOut",
                stagger: 0.07,
              },
              0,
            );

          gsap
            .timeline({
              scrollTrigger: {
                trigger: "#home",
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
              defaults: { ease: "none" },
            })
            .to(
              ".hz-depth",
              { scale: 1.09, yPercent: 11, transformOrigin: "67% 75%" },
              0,
            )
            .to(".hz-birds", { yPercent: -100, xPercent: 44 }, 0);

          gsap
            .timeline({
              scrollTrigger: { trigger: "#demo", start: "top 76%", once: true },
            })
            .from(".hz-window", {
              rotateX: 7,
              transformPerspective: 1100,
              y: 36,
              duration: 0.75,
            })
            .from(
              ".hz-question,.hz-response",
              {
                opacity: 0.35,
                x: (i: number) => (i ? -20 : 20),
                stagger: 0.18,
                duration: 0.5,
              },
              0.12,
            );

          gsap.from(".hz-prompt", {
            rotateY: -9,
            rotateZ: 4,
            y: 22,
            duration: 0.85,
            scrollTrigger: {
              trigger: ".hz-output",
              start: "top 80%",
              once: true,
            },
          });
          gsap.from(".hz-questions details", {
            "--draw": 0,
            stagger: 0.09,
            duration: 0.65,
            scrollTrigger: { trigger: questions, start: "top 84%", once: true },
          });
          gsap
            .timeline({
              scrollTrigger: {
                trigger: "#launch",
                start: "top 92%",
                end: "clamp(bottom 93%)",
                scrub: true,
              },
              defaults: { ease: "none" },
            })
            .from(".hz-orb", { yPercent: 68, scale: 0.87 }, 0)
            .from(".hz-far", { y: 46 }, 0)
            .from(".hz-near", { y: 18 }, 0);
        },
        root,
      );
      media.add(
        { wide: "(min-width:861px) and (min-height:600px)", motion: normal },
        (ctx) => {
          if (!ctx.conditions?.motion) return;
          const wide = !!ctx.conditions.wide;
          if (wide) uses.classList.add("hz-story");
          const objects = q(".hz-object");
          q(".hz-lesson").forEach((section, i) => {
            const trigger = wide ? section : objects[i];
            const move = gsap.timeline({
              scrollTrigger: {
                trigger,
                start: wide && i ? "top 76%" : "top 93%",
                end: wide && i ? "top 29%" : "center 53%",
                scrub: 0.35,
              },
            });
            if (wide && i)
              move.from(
                objects[i],
                {
                  clipPath: "inset(100% 0% 0% 0%)",
                  duration: 0.5,
                  ease: "power1.inOut",
                },
                0,
              );
            if (i === 0)
              move
                .from(
                  ".hz-paper-stack",
                  { rotationX: 40, rotationZ: -18, y: 64, duration: 0.7 },
                  0,
                )
                .from(
                  ".hz-notes-body b",
                  { "--mark": 0, stagger: 0.14, duration: 0.38 },
                  0.27,
                )
                .from(
                  ".hz-note>svg path",
                  { strokeDasharray: 1, strokeDashoffset: 1, duration: 0.39 },
                  0.6,
                );
            if (i === 1)
              move
                .from(
                  ".hz-envelope",
                  { rotationX: 42, rotationZ: -2, y: 54, duration: 0.78 },
                  0,
                )
                .from(".hz-sheet", { yPercent: 28, duration: 0.61 }, 0.3)
                .from(".hz-writing-line", { scaleX: 0, duration: 0.26 }, 0.74);
            if (i === 2)
              move
                .from(
                  ".hz-watch",
                  { rotationX: 50, rotationZ: 5, y: 48, duration: 0.8 },
                  0,
                )
                .from(
                  ".hz-needle",
                  { rotationZ: -95, duration: 0.77, ease: "back.out(1.65)" },
                  0.23,
                );
          });
          ScrollTrigger.refresh();
          return () => uses.classList.remove("hz-story");
        },
        root,
      );
      return () => {
        clearTimeout(refresh);
        resize.disconnect();
        media.revert();
      };
    },
    { scope: main },
  );

  function navigate(e: MouseEvent<HTMLElement>) {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    )
      return;
    const anchor = (e.target as Element).closest<HTMLAnchorElement>(
      'a[href^="#"]',
    );
    if (!anchor) return;
    const target = document.getElementById(anchor.hash.slice(1));
    if (!target) return;
    e.preventDefault();
    if (location.hash !== anchor.hash) history.pushState(null, "", anchor.hash);
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    // A chapter link also replaces the example. Let React lay it out and
    // refresh the scroll geometry before starting native smooth scrolling.
    requestAnimationFrame(() =>
      target.scrollIntoView({
        behavior: reduceMotion() ? "instant" : "smooth",
        block: "start",
      }),
    );
  }
  return (
    <main
      id="main"
      tabIndex={-1}
      ref={main}
      className="horizon"
      onClick={navigate}
    >
      {children}
    </main>
  );
}
