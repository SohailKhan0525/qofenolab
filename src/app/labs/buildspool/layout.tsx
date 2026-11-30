import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./buildspool.css";

const display = localFont({ src: "./fonts/gloock.woff2", variable: "--bs-display", display: "swap" });
const body = localFont({ src: "./fonts/schibsted-grotesk.woff2", weight: "400 900", variable: "--bs-body", display: "swap" });
const mono = localFont({ src: "./fonts/space-mono.woff2", variable: "--bs-mono", display: "swap", preload: false });

export default function BuildspoolLayout({ children }: { children: ReactNode }) {
  return <div className={`bs-page ${display.variable} ${body.variable} ${mono.variable}`}>{children}</div>;
}
