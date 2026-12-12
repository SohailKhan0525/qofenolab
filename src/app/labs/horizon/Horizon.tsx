"use client";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Landscape from "./Landscape";
import "./horizon.css";
const examples = [
  [
    "Reading",
    "What did the team actually agree to?",
    "“We agreed to test the new checkout on Friday. Maya suggested launching Monday if the test goes well.”",
    "Friday’s test is confirmed. Monday’s launch is a suggestion, and it depends on the test results.",
    "Separate a decision from a suggestion.",
    "“Agreed” tells you what the team committed to. “Suggested” leaves room to say no. Ask who makes the final call before putting Monday on the calendar.",
  ],
  [
    "Writing",
    "Can you make this sound more direct?",
    "“I was just wondering whether you might have a chance to take a look at the draft sometime before Friday.”",
    "Could you review the draft before Friday?",
    "Keep the request. Lose the hesitation.",
    "The shorter version keeps the deadline and the question. To make the feedback more useful, specify what you need reviewed. Try “Could you check the figures in the draft before Friday?”",
  ],
  [
    "Reasoning",
    "Should we record a demo or run it live?",
    "Our team works across four time zones. We want everyone to see the new flow and ask questions.",
    "Record the walkthrough so everyone can watch it. Collect questions in one thread, then schedule a live session if any decisions are still open.",
    "Find the trade-off that matters.",
    "A recording gives everyone access. A live demo gives you immediate feedback. If the team needs a decision today, invite the decision makers to a short live call and share the recording afterward.",
  ],
];
const feed = "/labs/qofeno/updates.xml";
function Logo() {
  return (
    <a className="brand" href="#home">
      <svg width="37" height="37" viewBox="0 0 40 40" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <rect
            key={i}
            x="18"
            y="0"
            width="4"
            height="15"
            rx="2"
            fill="#fa5124"
            transform={"rotate(" + (i * 360) / 14 + " 20 20)"}
          />
        ))}
      </svg>
      Qofeno
    </a>
  );
}
export default function Horizon() {
  const root = useRef<HTMLElement>(null);
  const [index, set] = useState(0),
    [copied, copy] = useState("");
  const item = examples[index];
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.from(".rise", { y: 36, duration: 1 });
        gsap.from(".flock", { x: -38, duration: 1.6 });
        gsap.utils
          .toArray<HTMLElement>("section h2", root.current)
          .forEach((el) =>
            gsap.from(el, {
              y: 16,
              duration: 0.6,
              scrollTrigger: { trigger: el, start: "top 92%" },
            }),
          );
      },
      root,
    );
    return () => media.revert();
  }, []);
  useLayoutEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const anim = gsap.from(root.current!.querySelector(".answer"), {
        y: 14,
        duration: 0.45,
      });
      return () => {
        anim.revert();
      };
    }
  }, [index]);
  const prompt =
    "I’m working on [task] for [audience]. Here’s the context: [notes]. Give me [format] and flag any assumptions I should check.";
  return (
    <main ref={root} className="horizon" id="home">
      <header>
        <Logo />
        <nav>
          <a href="#demo">Preview</a>
          <a href="#reading">Use cases</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="pill" href="#launch">
          Launch updates <span>↗</span>
        </a>
      </header>
      <section className="vista">
        <Landscape />
        <div className="intro">
          <small>
            <i /> In development
          </small>
          <h1>
            Think it
            <br />
            <em>through.</em>
          </h1>
          <p>
            Qofeno is a conversational AI that helps you read closely, write
            clearly, and work through decisions.
          </p>
          <a className="pill" href="#demo">
            Explore the demo <span>↓</span>
          </a>
        </div>
      </section>
      <section id="demo">
        <div>
          <small>01 / Interactive preview</small>
          <h2>Start with a question.</h2>
          <p>Choose a scripted conversation to see how Qofeno responds.</p>
          <div className="choices">
            {examples.map(([label], i) => (
              <button
                key={label}
                aria-pressed={index === i}
                onClick={() => set(i)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <article aria-live="polite">
          <small>You</small>
          <p>{item[2]}</p>
          <strong>{item[1]}</strong>
          <div className="answer">
            <small>✳ Qofeno</small>
            {item[3]}
          </div>
        </article>
      </section>
      {examples.map(([label, , , , heading, body], i) => (
        <section key={label} id={label.toLowerCase()}>
          <div>
            <small>
              0{i + 2} / {label}
            </small>
            <h2>{heading}</h2>
          </div>
          <div>
            <p>{body}</p>
            <a href="#demo" onClick={() => set(i)}>
              View {label.toLowerCase()} example ↑
            </a>
          </div>
        </section>
      ))}
      <section id="guide">
        <div>
          <small>05 / Prompt builder</small>
          <h2>Give your question context.</h2>
        </div>
        <div>
          <p>{prompt}</p>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(prompt);
                copy("Copied");
              } catch {
                copy("Select the text above to copy manually");
              }
            }}
          >
            {copied || "Copy template"}
          </button>
        </div>
      </section>
      <section id="faq">
        <div>
          <small>06 / FAQ</small>
          <h2>Before you try it.</h2>
        </div>
        <div>
          {[
            [
              "Can I chat with Qofeno today?",
              "Qofeno is in development. This preview contains three prewritten conversations.",
            ],
            [
              "Can I upload my own notes?",
              "The preview only uses the sample notes shown here. You can copy the template and fill it in privately.",
            ],
            [
              "When will Qofeno launch?",
              "There’s no announced release date. Follow the public feed below for news.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section id="launch">
        <div>
          <small>07 / Launch updates</small>
          <h2>Follow Qofeno.</h2>
        </div>
        <div>
          <p>
            Add the public Atom feed to your feed reader for development notes
            and release news.
          </p>
          <a className="pill" href={feed}>
            Open launch feed ↗
          </a>
        </div>
      </section>
      <footer>
        <Logo />
        <a href="/">All labs ↗</a>
      </footer>
    </main>
  );
}
