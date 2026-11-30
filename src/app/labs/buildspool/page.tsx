import type { Metadata } from "next";
import { siteOrigin } from "@/lib/urls";
import Hero from "@/sections/buildspool/Hero";
import Walkthrough from "@/sections/buildspool/Walkthrough";
import Process from "@/sections/buildspool/Process";
import Starters from "@/sections/buildspool/Starters";
import Models from "@/sections/buildspool/Models";
import Handoff from "@/sections/buildspool/Handoff";
import License from "@/sections/buildspool/License";
import Questions from "@/sections/buildspool/Questions";
import Close from "@/sections/buildspool/Close";
import Nav from "./Nav";
import { Arrow, Mark } from "./Mark";
import { ProjectProvider } from "@/lib/buildspool/ProjectContext";

const title = "Buildspool — AI site builder with a $19 lifetime license";
const description = "Explore a preview of Buildspool. Customize a starter and download its editable source. The planned single-builder license is $19 once.";
const url = siteOrigin + "/labs/buildspool/";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { type: "website", title, description, url, siteName: "Buildspool" },
};

export default function BuildspoolPage() {
  return <>
    <Nav />
    <main id="main" tabIndex={-1}>
      <ProjectProvider>
        <Hero /><Walkthrough /><Process /><Starters /><Models /><Handoff /><License /><Questions /><Close />
      </ProjectProvider>
    </main>
    <footer className="bs-sitefoot"><div className="bs-container">
      <a className="bs-wordmark" href="#top" aria-label="Buildspool, back to top"><Mark />Buildspool</a>
      <a href="#walkthrough">Try the walkthrough</a>
      <a href="/">Qofeno Lab <Arrow direction="up-right" /></a>
    </div></footer>
  </>;
}
