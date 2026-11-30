import { sampleArt } from "./art";

export type StarterId = "studio" | "launch" | "fieldbook";
export type SampleBrief = { name: string; headline: string; description: string };
export type Starter = {
  id: StarterId;
  type: string;
  structure: string;
  use: string;
  brief: SampleBrief;
};

export const starters: readonly Starter[] = [
  {
    id: "studio", type: "Business website", structure: "Studio & collection",
    use: "Introduce a small business and let visitors browse a collection.",
    brief: { name: "Kiln House", headline: "Clay for everyday rituals.", description: "Wheel-thrown stoneware for the kitchen and the table. A small collection of pieces made for daily use." },
  },
  {
    id: "launch", type: "Product launch", structure: "Product & checklist",
    use: "Show what a product does and give visitors a first task to try.",
    brief: { name: "Relay", headline: "A clearer path to launch.", description: "A release desk for independent makers. Turn the last loose ends of a project into a short, workable checklist." },
  },
  {
    id: "fieldbook", type: "Personal tool", structure: "Guide & notebook",
    use: "Build a little tool around a guide, a checklist, and a place to write.",
    brief: { name: "Fieldnotes", headline: "Make a record of the walk.", description: "A pocket notebook for slow walks. Pick a field prompt, stop for a minute, and record what you notice." },
  },
];

export function getStarter(value: string | null): Starter | undefined {
  return starters.find(starter => starter.id === value);
}

export function sampleUrl(id: StarterId) {
  return `/labs/buildspool/samples/${id}/`;
}

export function filename(name: string) {
  const stem = name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70);
  return `${stem || "buildspool-project"}.html`;
}

export function escapeHtml(value: string) {
  const entities: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return value.replace(/[&<>"']/g, char => entities[char]);
}

const sharedStyles = `
*{box-sizing:border-box}body{margin:0;line-height:1.5}main,header,footer{width:min(100%,1080px);margin:auto}
header{display:flex;align-items:center;justify-content:space-between;gap:18px;border-bottom:1px solid var(--rule);padding:14px clamp(16px,5vw,50px)}
header strong{font-size:clamp(16px,2.5vw,25px);line-height:1.15;overflow-wrap:anywhere}header small,footer,.eyebrow{font:10px/1.45 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.075em}header small{text-align:right}
h1,h2,p{margin:0}.opening{padding:clamp(20px,4vw,52px) clamp(16px,5vw,50px);display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);align-items:center;gap:clamp(12px,4vw,48px)}
h1{font-size:clamp(28px,6vw,76px);line-height:.99;letter-spacing:-.055em;overflow-wrap:anywhere;text-wrap:balance}.intro{font:clamp(12px,1.5vw,17px)/1.55 system-ui,sans-serif;margin-top:clamp(10px,2vw,24px);max-width:40ch;overflow-wrap:anywhere}
.illustration{display:grid;min-width:0;align-items:center;overflow:hidden}.illustration svg{width:100%;height:auto;display:block}
.contents{padding:clamp(20px,3.5vw,44px) clamp(16px,5vw,50px);border-top:1px solid var(--rule)}.contents h2{font-size:clamp(21px,3vw,36px);line-height:1.2;margin-bottom:12px;letter-spacing:-.035em}
footer{border-top:1px solid var(--rule);padding:16px clamp(16px,5vw,50px);overflow-wrap:anywhere}
summary,label:has(input){cursor:pointer;min-height:44px}summary{padding:10px 0}details+details,.task+.task{border-top:1px solid var(--rule)}details p{padding-bottom:14px;font:14px/1.55 system-ui,sans-serif;max-width:58ch}
:focus-visible{outline:2px solid currentColor;outline-offset:2px}
@media(max-width:450px){.opening{grid-template-columns:minmax(0,1fr)}.illustration svg{max-height:178px}.intro{max-width:48ch}header small{max-width:13ch}}
`;

const templateStyles: Record<StarterId, string> = {
  studio: `body{background:#f5ead8;color:#432b20;--rule:#c7ad92;font-family:Georgia,serif}header strong{font-weight:normal;font-style:italic}.eyebrow{margin-bottom:10px;color:#82452f}.illustration{background:#dec8ae}.opening{min-height:260px}details summary{font-weight:bold}.collection{display:grid;grid-template-columns:1fr 1.6fr;gap:16px} @media(max-width:480px){.collection{display:block}}`,
  launch: `body{background:#292133;color:#f8eafd;--rule:#6a596e;font-family:Arial,sans-serif}header strong{letter-spacing:-.06em}.eyebrow{color:#ebbcff;margin-bottom:10px}.opening{background:#352941}.illustration{border:1px solid #65516c}.contents{display:grid;grid-template-columns:1fr 1.35fr;gap:18px}.task{display:flex;align-items:center;gap:10px;font-size:14px}.task input{accent-color:#b376c9;width:18px;height:18px}.task:has(input:checked) span{text-decoration:line-through;color:#d0c3d4}@media(max-width:500px){.contents{display:block}}`,
  fieldbook: `body{background:#e2e7d6;color:#293a2c;--rule:#a6af96;font-family:Georgia,serif}header strong{font: bold 18px ui-monospace,monospace;letter-spacing:-.055em}.opening{grid-template-columns:1fr 1.04fr}.eyebrow{margin-bottom:10px}.contents{display:grid;grid-template-columns:1fr 1.2fr;gap:24px}.contents label{display:block;font-weight:bold;margin-bottom:8px}.contents textarea{width:100%;min-height:95px;background:#f2f2de;color:inherit;border:1px solid #889678;padding:10px;font:14px/1.5 Georgia,serif}.contents small{display:block;font:12px/1.5 system-ui,sans-serif}.illustration{border:1px solid var(--rule)}@media(max-width:500px){.opening,.contents{grid-template-columns:1fr}}`,
};

const samples: Record<StarterId, { note: string; eyebrow: string; details: string }> = {
  studio: {
    note: "Stoneware studio", eyebrow: "The tabletop collection",
    details: `<section class="contents collection">
    <h2>On the shelf</h2>
    <div>
      <details><summary>The breakfast bowl</summary><p>A low, open bowl with a satin glaze. The broad foot keeps it steady at the table.</p></details>
      <details><summary>The pouring jug</summary><p>A narrow spout and a hand-pulled handle make this a companion for coffee or flowers.</p></details>
      <details><summary>The everyday cup</summary><p>A small footed cup with a thumb-sized dip in the handle and a warm iron glaze.</p></details>
    </div>
  </section>`,
  },
  launch: {
    note: "Release workspace", eyebrow: "A desk for independent makers",
    details: `<section class="contents">
    <h2>First release checklist</h2>
    <div>
      <label class="task"><input type="checkbox" checked><span>Write the one-sentence brief</span></label>
      <label class="task"><input type="checkbox"><span>Test the first-run experience</span></label>
      <label class="task"><input type="checkbox"><span>Publish the release notes</span></label>
    </div>
  </section>`,
  },
  fieldbook: {
    note: "Walking notebook", eyebrow: "A field guide in pocket form",
    details: `<section class="contents">
    <div><h2>Field prompts</h2>
      <details><summary>Listen</summary><p>Pause for a minute. Write down the nearest sound and the most distant one.</p></details>
      <details><summary>Look closer</summary><p>Choose a palm-sized patch of ground. Describe a texture or a color you would have missed.</p></details>
    </div>
    <div><label for="note">Your observation</label><textarea id="note" rows="4" placeholder="At the edge of the path…" aria-describedby="note-hint"></textarea><small id="note-hint">Copy your note somewhere permanent before closing this page.</small></div>
  </section>`,
  },
};

export function buildSample(starter: Starter, brief: SampleBrief): string {
  const name = escapeHtml(brief.name.trim() || starter.brief.name);
  const headline = escapeHtml(brief.headline.trim() || starter.brief.headline);
  const description = escapeHtml(brief.description.trim() || starter.brief.description);
  const content = samples[starter.id];
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${description}">
  <title>${name}</title>
  <style>${sharedStyles}${templateStyles[starter.id]}</style>
</head>
<body>
  <header><strong>${name}</strong><small>${content.note}</small></header>
  <main>
    <section class="opening">
      <div>
        <p class="eyebrow">${content.eyebrow}</p>
        <h1>${headline}</h1>
        <p class="intro">${description}</p>
      </div>
      <div class="illustration">
        ${sampleArt(starter.id)}
      </div>
    </section>
    ${content.details}
  </main>
  <footer>${name}</footer>
</body>
</html>
`;
}
