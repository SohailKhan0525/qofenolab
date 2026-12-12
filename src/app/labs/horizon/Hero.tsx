"use client";
import { useRef, useState, useEffect } from "react";
import { Brand, Icon } from "./Marks";
import { Scenery } from "./Scenery";
import { Ambience } from "./Ambience";

const links = [
  ["demo", "Demo"],
  ["reading", "Use cases"],
  ["guide", "Prompt builder"],
  ["faq", "FAQ"],
];
export default function Hero() {
  const [paused, pause] = useState(false);
  const [spins, spin] = useState(0);
  const [available, ready] = useState<boolean | null>(null);
  const [night, setNight] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [open]);
  return (
    <section
      id="home"
      className="hz-hero"
      aria-labelledby="hz-title"
      data-night={night}
      data-paused={paused}
    >
      <div className="hz-light" aria-hidden="true" />
      <header
        className="hz-head"
        ref={header}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Brand />
        <a className="hz-cta hz-updates" href="#launch">
          Launch updates <Icon name="upRight" />
        </a>
        <button
          type="button"
          className="hz-menu"
          ref={menu}
          aria-controls="hz-nav"
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav aria-label="Horizon" id="hz-nav" data-open={open}>
          {links.map(([id, name]) => (
            <a key={id} href={"#" + id}>
              {name}
            </a>
          ))}
        </nav>
      </header>
      <div className="hz-intro">
        <span className="hz-kicker">
          <i />
          In development
        </span>
        <h1 id="hz-title">
          <span>Think it</span>{" "}
          <em>
            through<span>.</span>
          </em>
        </h1>
        <p>
          Qofeno is a conversational AI that helps you read closely, write
          clearly, and make better decisions.
        </p>
        <div className="hz-actions">
          <a className="hz-cta hz-explore" href="#demo">
            Explore the demo <Icon name="arrow" />
          </a>
          {available !== false && (
            <button
              className="hz-turn"
              disabled={!available}
              type="button"
              onClick={() => spin((n) => n + 1)}
            >
              <Icon name="cube" />
              Spin 360°
            </button>
          )}
        </div>
      </div>
      <Scenery night={night} paused={paused} spin={spins} onReady={ready} />
      <div className="hz-tools hz-ui">
        <a href="#demo" className="hz-scroll">
          <span>
            <Icon name="down" />
          </span>{" "}
          <span>Scroll to explore</span>
        </a>
        <Ambience />
        <button
          className="hz-pause"
          type="button"
          aria-label={paused ? "Play scene" : "Pause scene"}
          title={paused ? "Play scene" : "Pause scene"}
          onClick={() => pause(!paused)}
        >
          <Icon name={paused ? "play" : "pause"} />
        </button>
        <div role="group" aria-label="Time of day" className="hz-time">
          <button
            type="button"
            aria-label="Dawn"
            title="Dawn"
            aria-pressed={!night}
            onClick={() => setNight(false)}
          >
            <Icon name="sun" />
          </button>
          <button
            type="button"
            aria-label="Dusk"
            title="Dusk"
            aria-pressed={night}
            onClick={() => setNight(true)}
          >
            <Icon name="moon" />
          </button>
        </div>
      </div>
    </section>
  );
}
