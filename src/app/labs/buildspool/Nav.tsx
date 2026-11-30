"use client";
import { useRef } from "react";
import { Arrow, Mark } from "./Mark";

const links = [["Starters", "#starters"], ["Model options", "#models"], ["License", "#license"]];
export default function Nav() {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => { if (menu.current) menu.current.open = false; };
  return <header className="bs-header" id="top"><div className="bs-container bs-nav-inner">
    <a className="bs-wordmark" href="#top"><Mark />Buildspool</a>
    <nav aria-label="Main navigation">
      <div className="bs-nav-sections">{links.map(([label, url]) => <a key={url} href={url}>{label}</a>)}</div>
      <details className="bs-small-nav" ref={menu} onKeyDown={event => {
        if (event.key === "Escape") { close(); menu.current?.querySelector("summary")?.focus(); }
      }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}>
        <summary aria-label="Section menu"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 5h14M2 9h14M2 13h14" /></svg></summary>
        <div>{links.map(([label, url]) => <a key={url} href={url} onClick={close}>{label}</a>)}</div>
      </details>
      <a className="bs-nav-cta" href="#walkthrough">Try the walkthrough <Arrow /></a>
    </nav>
  </div></header>;
}
