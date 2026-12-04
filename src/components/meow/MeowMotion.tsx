"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

type Props = { children: ReactNode };

/**
 * Page-level choreography owns only explicitly marked, noninteractive targets.
 * Illustration components own their inner timelines and are excluded here.
 * Content is complete and visible in server HTML; there is no reveal-only CSS.
 */
export function MeowMotion({ children }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!root.current) return;
    const page = root.current;
    const media = gsap.matchMedia(page);
    let mounted = true;
    let refreshFrame = 0;

    const select = (selector: string, within: ParentNode = page) =>
      Array.from(within.querySelectorAll<HTMLElement>(selector)).filter((element) =>
        !element.closest("[data-illustration], [data-demo], a, button, input, select, textarea") &&
        !element.querySelector("a, button, input, select, textarea, [tabindex='0']"),
      );

    media.add({
      wide: "(min-width: 48rem)",
      narrow: "(max-width: 47.999rem)",
      reduce: "(prefers-reduced-motion: reduce)",
    }, (context) => {
      // matchMedia reverts previous motion before entering this stable branch.
      if (context.conditions?.reduce) return;
      const wide = Boolean(context.conditions?.wide);
      const section = (id: string) => page.querySelector<HTMLElement>(`#${id}`);

      const hero = section("meow-hero");
      if (hero) {
        const lines = select("[data-meow-line]", hero);
        const kickers = select("[data-meow-kicker]", hero);
        const entrance = gsap.timeline({ id: "meow-hero-editorial" });
        if (kickers.length) entrance.from(kickers, {
          x: wide ? -10 : -5,
          duration: 0.65,
          ease: "power3.out",
          immediateRender: false,
        }, 0);
        if (lines.length) entrance.from(lines, {
          yPercent: wide ? 16 : 9,
          rotation: wide ? -0.65 : 0,
          transformOrigin: "left bottom",
          duration: 0.95,
          stagger: 0.09,
          ease: "power4.out",
          immediateRender: false,
        }, 0.08);
      }

      const grant = section("meow-grant");
      if (grant) {
        const numbers = select("[data-meow-grant-number]", grant);
        const rules = select("[data-meow-rule]", grant);
        const reveal = gsap.timeline({
          id: "meow-grant-scale",
          defaults: { ease: "none" },
          scrollTrigger: {
            id: "meow-grant-scale",
            trigger: grant, start: "top 85%", end: "center 60%",
            scrub: true, invalidateOnRefresh: true,
          },
        });
        if (numbers.length) reveal.from(numbers, {
          scale: wide ? 0.9 : 0.96,
          rotation: wide ? -1.5 : 0,
          transformOrigin: "left bottom",
          duration: 1,
          immediateRender: false,
        }, 0);
        if (rules.length) reveal.from(rules, {
          scaleX: 0.15, transformOrigin: "left center", duration: 1,
          immediateRender: false,
        }, 0);
      }

      const eligibility = section("meow-eligibility");
      if (eligibility) {
        const checks = select("[data-meow-check]", eligibility);
        if (checks.length) gsap.from(checks, {
          scale: 0.65,
          rotation: -35,
          transformOrigin: "center center",
          stagger: 0.12,
          duration: 0.7,
          ease: "back.out(1.15)",
          immediateRender: false,
          scrollTrigger: {
            id: "meow-eligibility-confirm",
            trigger: eligibility, start: "top 76%", once: true,
          },
        });
      }

      const process = section("meow-process");
      if (process) {
        const rails = select("[data-meow-process-rail]", process);
        if (rails.length) gsap.from(rails, {
          scaleY: 0, transformOrigin: "center top", ease: "none",
          scrollTrigger: {
            id: "meow-process-spine",
            trigger: process, start: "top 68%", end: "bottom 65%",
            scrub: true, invalidateOnRefresh: true,
          },
        });
        const steps = select("[data-meow-process-step]", process);
        steps.forEach((step, index) => {
          const marks = select("[data-meow-step-mark]", step);
          if (!marks.length) return;
          gsap.from(marks, {
            scale: 0.55, rotation: -45, transformOrigin: "center center",
            ease: "none",
            scrollTrigger: {
              id: `meow-process-stage-${index}`,
              trigger: step, start: "top 78%", end: "top 43%",
              scrub: true, invalidateOnRefresh: true,
            },
          });
        });
      }

      const possibilities = section("meow-possibilities");
      if (possibilities) {
        const cards = select("[data-meow-possibility]", possibilities);
        if (cards.length) gsap.from(cards, {
          y: (index) => (index % 2 ? 1 : -1) * (wide ? 22 : 6),
          rotation: (index) => wide ? (index % 2 ? 1.6 : -1.6) : 0,
          transformOrigin: "center center",
          ease: "none",
          scrollTrigger: {
            id: "meow-possibilities-align",
            trigger: possibilities, start: "top 85%", end: "center 65%",
            scrub: true, invalidateOnRefresh: true,
          },
        });
      }

      const review = section("meow-review");
      if (review) {
        const lines = select("[data-meow-review-line]", review);
        if (lines.length) gsap.from(lines, {
          scaleX: 0,
          transformOrigin: "left center",
          stagger: 0.3,
          duration: 1,
          ease: "none",
          scrollTrigger: {
            id: "meow-review-inspection",
            trigger: review, start: "top 70%", end: "bottom 67%",
            scrub: true, invalidateOnRefresh: true,
          },
        });
      }

      const questions = section("meow-questions");
      if (questions) {
        const rules = select("[data-meow-question-rule]", questions);
        if (rules.length) gsap.from(rules, {
          scaleX: 0.12,
          transformOrigin: "left center",
          stagger: 0.07,
          duration: 0.8,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            id: "meow-questions-drafting",
            trigger: questions, start: "top 80%", once: true,
          },
        });
      }

      const apply = section("meow-apply");
      if (apply) {
        const lines = select("[data-meow-apply-line]", apply);
        const rules = select("[data-meow-apply-rule]", apply);
        const close = gsap.timeline({
          id: "meow-apply-unfold",
          scrollTrigger: {
            id: "meow-apply-unfold",
            trigger: apply, start: "top 82%", once: true,
          },
        });
        if (lines.length) close.from(lines, {
          y: wide ? 18 : 8,
          rotationX: wide ? 10 : 0,
          transformPerspective: 700,
          transformOrigin: "left bottom",
          stagger: 0.09,
          duration: 0.9,
          ease: "power3.out",
          immediateRender: false,
        }, 0);
        if (rules.length) close.from(rules, {
          scaleX: 0.1, transformOrigin: "left center", duration: 1,
          ease: "power2.out", immediateRender: false,
        }, 0.1);
      }
    });

    // Disclosure changes and late local fonts can change natural section positions.
    const refresh = () => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => {
        if (mounted) ScrollTrigger.refresh();
      });
    };
    page.addEventListener("toggle", refresh, true);
    document.fonts.ready.then(() => { if (mounted) refresh(); });

    return () => {
      mounted = false;
      cancelAnimationFrame(refreshFrame);
      page.removeEventListener("toggle", refresh, true);
      media.revert();
    };
  }, { scope: root });

  return <div ref={root} data-meow-motion-root>{children}</div>;
}
