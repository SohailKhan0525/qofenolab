"use client";
import { useState, useRef, type ReactNode } from "react";
import { gsap, useGSAP, ScrollTrigger, reduceMotion } from "@/lib/gsap";
import { Icon, Sunburst } from "./Marks";

const examples = [
  {
    label: "Reading",
    icon: "book",
    id: "reading",
    context:
      "“We agreed to test the new checkout on Friday. Maya suggested launching Monday if the test goes well.”",
    question: "What did the team actually agree to?",
    answer:
      "The team agreed to test the checkout on Friday. Monday is a possible launch date, and it still depends on the test results.",
    follow: "What should I confirm with Maya?",
    detail:
      "Ask Maya who makes the launch decision and which results they need to see on Friday. Keep Monday tentative until you hear back.",
    heading: (
      <>
        What’s <em>decided?</em>
      </>
    ),
    summary:
      "A suggestion in a meeting can easily become a deadline in the notes. Look for the words “agreed” and “suggested” to see which date you can put on the calendar.",
  },
  {
    label: "Writing",
    icon: "write",
    id: "writing",
    context:
      "“I was just wondering whether you might have a chance to take a look at the draft sometime before Friday.”",
    question: "Can you make this sound more direct?",
    answer:
      "“Could you review the draft before Friday?” The request and the deadline are both in the first sentence.",
    follow: "Make it warmer and ask about the figures.",
    detail:
      "Hi Maya, could you check the figures in the draft before Friday? I’d love a second pair of eyes on the totals. Thanks for taking a look!",
    heading: (
      <>
        A clearer <em>ask.</em>
      </>
    ),
    summary:
      "Start with a rough draft. Ask for a shorter version, then tell Qofeno who will read it. A colleague checking figures needs a different request from a friend reading for tone.",
  },
  {
    label: "Reasoning",
    icon: "reason",
    id: "reasoning",
    context:
      "Our team works across four time zones. We want everyone to see the new checkout and ask questions.",
    question: "Should we record a demo or run it live?",
    answer:
      "Record the walkthrough so everyone can watch it. Collect questions in one thread, then meet if a decision is still open.",
    follow: "What if we need a decision today?",
    detail:
      "Bring the people who can make that decision into a short call. Share the recording and a written summary so everyone else can catch up.",
    heading: (
      <>
        Weigh the <em>trade-offs.</em>
      </>
    ),
    summary:
      "A recording works across time zones. A live call lets you settle a question today. Change one constraint and see how it shifts the recommendation.",
  },
] as const;

export default function Examples({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [next, advance] = useState(false);
  const example = examples[index];
  const panel = useRef<HTMLDivElement>(null);
  const initial = useRef(true);
  useGSAP(
    () => {
      if (initial.current) {
        initial.current = false;
        return;
      }
      ScrollTrigger.refresh();
      if (reduceMotion()) return;
      gsap.from(".hz-message", {
        opacity: 0.4,
        y: 10,
        stagger: 0.095,
        duration: 0.43,
      });
    },
    { scope: panel, dependencies: [index, next], revertOnUpdate: true },
  );
  function select(i: number) {
    advance(false);
    setIndex(i);
  }
  return (
    <>
      <section
        className="hz-demo hz-split"
        id="demo"
        aria-labelledby="demo-title"
      >
        <div className="hz-copy">
          <span className="hz-kicker">
            <i />
            Interactive demo
          </span>
          <h2 id="demo-title">
            Ask a better <em>question.</em>
          </h2>
          <p>
            Choose a sample conversation. Then ask a follow-up to see how one
            detail can change the answer.
          </p>
          <div
            className="hz-selector"
            role="group"
            aria-label="Sample conversation"
          >
            {examples.map((ex, i) => (
              <button
                type="button"
                key={ex.id}
                aria-pressed={index === i}
                onClick={() => select(i)}
              >
                <Icon name={ex.icon} />
                {ex.label}
                <Icon name="arrow" />
              </button>
            ))}
          </div>
        </div>
        <div className="hz-window" ref={panel}>
          <div className="hz-bar">
            <Sunburst />
            Qofeno <span>Scripted preview</span>
          </div>
          <div
            className="hz-thread"
            aria-live="polite"
            aria-atomic="true"
            data-demo="conversation"
          >
            <div className="hz-message hz-question">
              {!next && <blockquote>{example.context}</blockquote>}
              <strong>{next ? example.follow : example.question}</strong>
            </div>
            <div className="hz-message hz-response">
              <Sunburst />
              <span>{next ? example.detail : example.answer}</span>
            </div>
          </div>
          <div className="hz-follow">
            <button type="button" onClick={() => advance(!next)}>
              <Icon name="reply" />
              {next ? "Back to the first question" : example.follow}
            </button>
          </div>
        </div>
      </section>
      <div className="hz-uses">
        <div className="hz-gallery">{children}</div>
        <div className="hz-lessons">
          {examples.map((ex, i) => (
            <section
              key={ex.id}
              id={ex.id}
              aria-labelledby={ex.id + "-title"}
              className="hz-lesson hz-copy"
            >
              <span className="hz-kicker">
                <span>0{i + 1}</span> {ex.label}
              </span>
              <h2 id={ex.id + "-title"}>{ex.heading}</h2>
              <p>{ex.summary}</p>
              <a href="#demo" className="hz-link" onClick={() => select(i)}>
                Try the {ex.id} example <Icon name="upRight" />
              </a>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
