# Qofeno Lab

Qofeno Lab is a collection of interactive browser projects. The home page is a directory of the labs. Each card opens the corresponding project at its own address. [Open the directory](https://qofeno.vercel.app/)

| Project | What to try | URL |
| --- | --- | --- |
| Qofeno Horizon | Turn a 3D sailing yacht, switch from dawn to dusk and try a sample conversation. | [Open Horizon](https://qofeno.vercel.app/labs/horizon/) |
| Idea Field | Make and test a small creative idea, then download the card. | [Open Idea Field](https://qofeno.vercel.app/labs/idea-field/) |
| Meow Lab | Explore the domain-owner AI credit program, review process and application checklist. | [Open Meow Lab](https://qofeno.vercel.app/labs/meow-lab/) |
| Under Sail | Orbit a Three.js pirate ship on a sunset ocean. Its standalone HTML also runs offline. | [Open Under Sail](https://qofeno.vercel.app/labs/sailboat/) |
| Dayframe | Plan a photo shoot around natural light. | [Open Dayframe](https://qofeno.vercel.app/labs/skill/) |
| Qofeno | Explore three scripted conversations for an AI assistant in development and follow its launch feed. | [Open Qofeno](https://qofeno.vercel.app/labs/qofeno/) |
| Qofeno Orbit | Inspect scoped skill packs, deterministic pre-commit gates, and a live runtime sizer for coding agents. | [Open Qofeno Orbit](https://qofeno.vercel.app/labs/elite-web-craft/) |
| Elite Web Craft | Roll a palette, type pairing and hero from a seed, and see how the skill's lint gate holds a Next.js build. | [Open Elite Web Craft](https://qofeno.vercel.app/labs/craft/) |
| Buildspool | Customize a website starter, inspect its source and export it. Explore the proposed $19 lifetime license. | [Open Buildspool](https://qofeno.vercel.app/labs/buildspool/) |

## Develop locally

Install Node.js 20.9 or later. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000/`. For a production check, run `npm run lint`, `npm run build`, and `npm start`.

## Add or update a lab

1. Choose a short slug. For a standalone lab, put its `index.html` and assets in `public/labs/<slug>/`. For a Next.js lab, create `src/app/labs/<slug>/page.tsx` and put its public files in `public/labs/<slug>/`.
2. Keep the original request in `public/labs/<slug>/prompt.txt`, or record the supplied skill in `skill.txt`. Add a card to the directory in `src/app/page.tsx`.
3. Push to `main`, the repository’s single branch. Vercel builds the Next.js project from the repository root and publishes the lab at `https://qofeno.vercel.app/labs/<slug>/`. Editing an existing slug updates that same URL.

## Qofeno AI

The Next.js App Router serves the Qofeno page. Its code-drawn lens, sample conversations, and room comparison use Young Serif, Public Sans, and scoped GSAP animation. The examples run in the browser. Add release entries to `public/labs/qofeno/updates.xml` to publish them to the launch feed.

## Meow Lab

An eight-section Next.js landing page built from the completed `build-code-first-websites` package. Original SVG illustrations explain domain ownership, review and the credit grant; scoped GSAP animates every section. Reduced-motion users get complete static illustrations and native scrolling. The page provides a downloadable preparation checklist and does not collect applications. No inbox or backend is configured.

The YC-backing statement is user-supplied brand copy. Model availability, credit conversion, expiry and approval timing are intentionally unspecified. See [design plan](docs/meow-lab/design-plan.md), [prompt](public/labs/meow-lab/prompt.txt) and [package provenance](docs/meow-lab/provenance.md).

The Under Sail prompt, Dayframe skill, and Qofeno brief are kept with the individual labs. [Under Sail prompt](public/labs/sailboat/prompt.txt) · [Dayframe skill](public/labs/skill/skill.txt) · [Qofeno prompt](public/labs/qofeno/prompt.txt) · [Qofeno skill](public/labs/qofeno/skill.txt) · [Qofeno Orbit prompt](public/labs/elite-web-craft/prompt.txt) · [Qofeno Orbit skill](public/labs/elite-web-craft/skill.txt) · [Elite Web Craft prompt](public/labs/craft/prompt.txt) · [Elite Web Craft skill](public/labs/craft/skill.txt)

## Idea Field

A free, eight-section Next.js lab for students. All eight illustrations are original SVG with scoped GSAP; the controls sit outside the artwork. The challenge is session-only and has no sign-up, timer or submission. [Design and verification plan](docs/idea-field/design-plan.md) · [Skill provenance](public/labs/idea-field/skill.txt).

## Qofeno Horizon

Horizon puts a Blender yacht on a mountain lake inside a glass globe. Drag the yacht, press the arrow keys or choose Spin 360°. Home restores the starting angle. A worker paints the two skies and terrain. WebGL2 renders the model, reflections, water and glass. An SVG keeps the lake visible during loading and on devices without WebGL2. The pause button stops ambient motion in the globe. The page uses the same motion sequence for either system preference.

The mesh ships in [yacht.json](public/labs/horizon/yacht.json). To regenerate it, use Blender 4.3 from the repository root with `blender -b -t 2 -P scripts/horizon/yacht.py`. The web build only needs the exported mesh.

GSAP animates the scroll transitions, notebook, letter and compass. Audio is synthesized on demand. Each demo is scripted, the prompt builder runs locally, and launch updates use the existing Qofeno Atom feed.

[Design and sources](docs/horizon/design-plan.md) · [Motion coverage](docs/horizon/motion-manifest.json) · [Browser checks](docs/horizon/verification.md)
