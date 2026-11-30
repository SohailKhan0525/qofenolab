"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { buildSample, filename, getStarter, starters } from "./samples";
import type { SampleBrief, Starter, StarterId } from "./samples";

type View = "Preview" | "Source";

type Project = {
  starter: Starter;
  brief: SampleBrief;
  displayName: string;
  fileName: string;
  html: string;
  byteCount: number;
  ready: boolean;
  view: View;
  setView: (view: View) => void;
  selectStarter: (id: StarterId) => void;
  change: (field: keyof SampleBrief, value: string) => void;
  downloadCurrent: (event: MouseEvent<HTMLAnchorElement>) => void;
};

const ProjectContext = createContext<Project | null>(null);

export function useProject() {
  const project = useContext(ProjectContext);
  if (!project) throw new Error("Buildspool project controls require a ProjectProvider");
  return project;
}

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [starter, setStarter] = useState(starters[0]);
  const [drafts, setDrafts] = useState<Partial<Record<StarterId, SampleBrief>>>({});
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<View>("Preview");

  useEffect(() => {
    const readLocation = () => {
      const id = new URLSearchParams(window.location.search).get("starter");
      setStarter(getStarter(id) ?? starters[0]);
      setView("Preview");
    };
    readLocation();
    setReady(true);
    window.addEventListener("popstate", readLocation);
    return () => window.removeEventListener("popstate", readLocation);
  }, []);

  const brief = drafts[starter.id] ?? starter.brief;
  const displayName = brief.name.trim() || starter.brief.name;
  const fileName = filename(displayName);
  const html = useMemo(() => buildSample(starter, brief), [starter, brief]);
  const byteCount = useMemo(() => new TextEncoder().encode(html).byteLength, [html]);

  function selectStarter(id: StarterId) {
    const next = getStarter(id);
    if (!next) return;
    const url = new URL(window.location.href);
    url.searchParams.set("starter", next.id);
    url.hash = "walkthrough";
    if (url.href !== window.location.href) window.history.pushState(null, "", url);
    setStarter(next);
    setView("Preview");
  }

  function change(field: keyof SampleBrief, value: string) {
    setDrafts(current => ({
      ...current,
      [starter.id]: { ...(current[starter.id] ?? starter.brief), [field]: value },
    }));
  }

  function downloadCurrent(event: MouseEvent<HTMLAnchorElement>) {
    if (!ready || !drafts[starter.id]) return;
    event.preventDefault();
    const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  return <ProjectContext.Provider value={{
    starter, brief, displayName, fileName, html, byteCount, ready, view, setView, selectStarter, change, downloadCurrent,
  }}>{children}</ProjectContext.Provider>;
}
