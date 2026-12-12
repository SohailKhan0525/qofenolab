import type { Metadata, Viewport } from "next";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import { feedUrl, siteOrigin } from "@/lib/urls";
import Horizon from "./Horizon";
import "./horizon.css";

const title = "Qofeno — Think it through";
const description =
  "Explore three sample conversations with Qofeno, an AI assistant in development, and build a prompt for your own work.";
const url = siteOrigin + "/labs/horizon/";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url, types: { "application/atom+xml": feedUrl } },
  openGraph: { title, description, url, type: "website", siteName: "Qofeno" },
};
export const viewport: Viewport = { themeColor: "#f8f4ea" };
export default function Page() {
  return <Horizon />;
}
