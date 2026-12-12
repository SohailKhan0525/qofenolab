import Link from "next/link";
import { feedUrl } from "@/lib/urls";
import Hero from "./Hero";
import Examples from "./Examples";
import { Notebook, Letter, Compass } from "./Artifacts";
import { CopyButton, Prompt } from "./Prompt";
import { Icon, Brand } from "./Marks";
import Nightfall from "./Nightfall";
import Motion from "./Motion";
import "./artifacts.css";

const questions = [
  [
    "Can I chat with Qofeno today?",
    "Qofeno is still in development. The demo lets you explore three prewritten conversations, each with a follow-up question.",
  ],
  [
    "Can I use my own notes?",
    "Yes, in the prompt builder. You can paste notes, choose an audience, and copy the resulting prompt into an assistant you already use. This preview doesn’t generate a response to your notes.",
  ],
  [
    "Where does my text go?",
    "The builder formats text in this tab. It has no submit step. Choosing Copy prompt puts the text on your device’s clipboard.",
  ],
  [
    "When will Qofeno launch?",
    "There’s no announced release date yet. Add the launch feed to your feed reader to get release notes as they’re published.",
  ],
];

function Closing() {
  return (
    <section id="launch" className="hz-launch" aria-labelledby="updates-title">
      <Nightfall />
      <div className="hz-sign">
        <span className="hz-kicker">
          <i />
          Launch updates
        </span>
        <h2 id="updates-title">
          Follow <em>Qofeno.</em>
        </h2>
        <p>
          Add the public Atom feed to your reader for development notes and
          release news.
        </p>
        <div className="hz-feed">
          <CopyButton text={feedUrl} label="Copy feed link" />
          <a href={feedUrl} className="hz-link">
            Open feed <Icon name="upRight" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Horizon() {
  return (
    <Motion>
      <Hero />
      <Examples>
        <Notebook />
        <Letter />
        <Compass />
      </Examples>
      <Prompt />
      <section id="faq" className="hz-split hz-faq" aria-labelledby="faq-title">
        <div className="hz-copy">
          <span className="hz-kicker">
            <i />
            FAQ
          </span>
          <h2 id="faq-title">
            Before you <em>ask.</em>
          </h2>
        </div>
        <div className="hz-questions">
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Icon name="plus" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <Closing />
      <footer className="hz-footer">
        <Brand />
        <Link href="/" prefetch={false}>
          All labs <Icon name="upRight" />
        </Link>
        <a href="#home">
          Back to top <Icon name="up" />
        </a>
      </footer>
    </Motion>
  );
}
