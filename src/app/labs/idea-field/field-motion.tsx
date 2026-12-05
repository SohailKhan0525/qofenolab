"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function FieldMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const sections = root.current?.querySelectorAll<HTMLElement>("[data-field-scene]") ?? [];
    for (const section of sections) {
      const scene = section.dataset.fieldScene;
      const ink = section.querySelector<SVGPathElement>("[data-field-ink]");
      const signal = section.querySelector<SVGElement>("[data-field-signal]");
      const parts = [...section.querySelectorAll<SVGGElement>("[data-field-part]")];
      if (!ink || !signal) continue;
      const scrub = scene === "combine" || scene === "test";
      const timeline = gsap.timeline(scene === "seed" ? {} : {
        scrollTrigger: {
          id: "idea-field:" + scene,
          trigger: section, start: "top 72%", end: "bottom 58%",
          scrub: scrub ? 0.22 : false, once: !scrub,
        },
      });
      if (scene === "seed") {
        const posts = section.querySelector("[data-field-press-post]");
        timeline.fromTo(parts, { y: (i) => i === 0 ? 28 : -45, x: (i) => i === 0 ? -19 : 26, opacity: .56 },
          { y: 0, x: 0, opacity: 1, stagger: .14, duration: .71, ease: "power3.out" }, 0)
          .fromTo(ink, { strokeDasharray: "100", strokeDashoffset: 100 },
            { strokeDashoffset: 0, duration: .74, ease: "power2.inOut" }, .17);
        if (posts) timeline.fromTo(posts, { opacity: .18 }, { opacity: .72, duration: .63 }, .12);
      } else if (scene === "observe") {
        timeline.fromTo(parts, { x: -28, opacity: .42 }, { x: 0, opacity: 1, duration: .55 }, 0)
          .fromTo(ink, { x: 27, opacity: .35 }, { x: 0, opacity: 1, duration: .43 }, .12);
      } else if (scene === "combine") {
        timeline.fromTo(parts, { x: (i) => i === 0 ? -23 : 24, y: (i) => i === 0 ? 9 : -10 }, { x: 0, y: 0, duration: .6, ease: "none" }, 0)
          .fromTo(ink, { strokeDasharray: "100", strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: .8, ease: "none" }, .12);
      } else if (scene === "constrain") {
        timeline.fromTo(parts, { scaleX: 1.2, transformOrigin: "50% 50%" }, { scaleX: 1, stagger: .1, duration: .47 }, 0)
          .fromTo(ink, { opacity: .25 }, { opacity: 1, duration: .31 }, .31);
      } else if (scene === "test") {
        const windowCut = section.querySelector("[data-field-window]");
        const reader = section.querySelector("[data-field-reader]");
        if (windowCut && reader) timeline.fromTo([windowCut, reader], { x: -184 }, { x: 0, duration: .82, ease: "none" }, .04);
        timeline.fromTo(ink, { strokeDasharray: "100", strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: .8, ease: "none" }, 0)
          .fromTo(parts, { opacity: .62 }, { opacity: 1, duration: .32, ease: "none" }, 0);
      } else if (scene === "example") {
        timeline.fromTo(parts, { y: 12, opacity: .25 }, { y: 0, opacity: 1, stagger: .17, duration: .45 }, 0)
          .fromTo(ink, { strokeDasharray: "100", strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: .43 }, .27);
      } else if (scene === "make") {
        timeline.fromTo(parts, { y: 13, opacity: .55 }, { y: 0, opacity: 1, duration: .39 }, 0)
          .fromTo(ink, { rotation: -16, transformOrigin: "0% 100%", y: 12 }, { rotation: 0, y: 0, duration: .53 }, .06);
      } else {
        timeline.fromTo(parts, { scaleY: .78, transformOrigin: "50% 10%" }, { scaleY: 1, duration: .54 }, 0)
          .fromTo(ink, { x: -24, opacity: .38 }, { x: 0, opacity: 1, duration: .44 }, .1);
      }
      timeline.fromTo(signal, { opacity: .22, scale: .6, transformOrigin: "50% 50%" }, {
        opacity: 1, scale: 1, duration: .24, ease: scrub ? "none" : "power2.out",
      }, "-=.12");
    }
    const footer = root.current?.querySelector("[data-field-footer]");
    const departureInk = footer?.querySelector("[data-field-departure-ink]");
    const departureMark = footer?.querySelector("[data-field-departure-mark]");
    if (footer && departureInk && departureMark) {
      gsap.timeline({ scrollTrigger: { id: "idea-field:departure", trigger: footer, start: "top 86%", once: true } })
        .fromTo(departureInk, { strokeDasharray: "100", strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: .76, ease: "power2.inOut" })
        .fromTo(departureMark, { opacity: .3, scale: .65, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: .28 }, "-=.13");
    }
  }, { scope: root });

  return <div ref={root}>{children}</div>;
}
