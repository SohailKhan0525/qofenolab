"use client";

import { useEffect, useRef } from "react";
import { Arrow, Mark } from "./Mark";

const links = [["Starters", "#starters"], ["Model options", "#models"], ["License", "#license"]];

export default function Nav() {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const details = menu.current;
    const toggle = details?.querySelector("summary");
    const main = details?.closest(".bs-page")?.querySelector("main");
    if (!details || !toggle || !main) return;
    const listeners = new AbortController();
    const { signal } = listeners;
    const items = [toggle, ...details.querySelectorAll<HTMLAnchorElement>("a")];
    const desktop = window.matchMedia("(min-width: 721px)");

    const sync = () => {
      main.inert = details.open;
      toggle.setAttribute("aria-expanded", String(details.open));
      if (details.open && !details.contains(document.activeElement)) toggle.focus({ preventScroll: true });
    };
    const close = () => {
      details.open = false;
      sync();
    };
    const handleKey = (event: KeyboardEvent) => {
      if (!details.open) return;
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        toggle.focus();
      } else if (event.key === "Tab") {
        const index = items.indexOf(document.activeElement as HTMLElement);
        if ((event.shiftKey && index === 0) || (!event.shiftKey && index === items.length - 1)) {
          event.preventDefault();
          items[event.shiftKey ? items.length - 1 : 0].focus();
        }
      }
    };
    const outside = (event: PointerEvent) => {
      if (details.open && !details.contains(event.target as Node)) close();
    };
    const follow = (event: MouseEvent) => {
      const anchor = (event.target as Element).closest<HTMLAnchorElement>("a");
      if (!anchor || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      close();
      const heading = document.getElementById(anchor.hash.slice(1))?.querySelector<HTMLElement>("h2");
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
        heading.addEventListener("blur", () => heading.removeAttribute("tabindex"), { once: true });
      }
    };
    const resize = () => {
      if (!desktop.matches || !details.open) return;
      const focused = details.contains(document.activeElement);
      close();
      if (focused) details.closest("nav")?.querySelector<HTMLElement>(".bs-nav-sections a")?.focus();
    };

    sync();
    details.addEventListener("toggle", sync, { signal });
    details.addEventListener("keydown", handleKey, { signal });
    details.addEventListener("click", follow, { signal });
    document.addEventListener("pointerdown", outside, { signal });
    desktop.addEventListener("change", resize, { signal });
    window.addEventListener("popstate", close, { signal });
    window.addEventListener("pagehide", close, { signal });
    return () => {
      main.inert = false;
      listeners.abort();
    };
  }, []);

  return <header className="bs-header" id="top"><div className="bs-container bs-nav-inner">
    <a className="bs-wordmark" href="#top"><Mark />Buildspool</a>
    <nav aria-label="Main navigation">
      <div className="bs-nav-sections">{links.map(([label, url]) => <a key={url} href={url}>{label}</a>)}</div>
      <details className="bs-small-nav" ref={menu}>
        <summary aria-label="Section menu" aria-controls="bs-menu-links"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 5h14M2 9h14M2 13h14" /></svg></summary>
        <div id="bs-menu-links">{links.map(([label, url]) => <a key={url} href={url}>{label}</a>)}</div>
      </details>
      <a className="bs-nav-cta" href="#walkthrough"><span><span className="bs-nav-prefix">Try the </span>walkthrough</span><Arrow /></a>
    </nav>
  </div></header>;
}
