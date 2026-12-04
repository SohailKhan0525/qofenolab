"use client";

import { useEffect, useRef } from "react";
import { MeowMark } from "./MeowMark";
import styles from "@/app/labs/meow-lab/meow.module.css";

const links = [["The grant", "#meow-grant"], ["Eligibility", "#meow-eligibility"], ["How it works", "#meow-process"], ["Questions", "#meow-questions"]];

export function MeowNavigation() {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  return <header className={styles.header}>
    <div className={`${styles.width} ${styles.navInner}`}>
      <a href="#meow-hero" className={styles.brand} aria-label="Meow Lab, back to top"><MeowMark /><span>meow<span className={styles.brandLab}>lab</span></span></a>
      <nav className={styles.desktopNav} aria-label="Meow Lab navigation">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
      <a className={styles.navCta} href="#meow-apply">Get started</a>
      <details className={styles.mobileMenu} ref={menu}><summary aria-label="Navigation menu"><span /><span /></summary><nav aria-label="Mobile navigation">{links.map(([label, href]) => <a key={href} href={href} onClick={() => { if (menu.current) menu.current.open = false; }}>{label}</a>)}</nav></details>
    </div>
  </header>;
}
