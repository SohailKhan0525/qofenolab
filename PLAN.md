# Buildspool launch preview

## Brief
A Next.js landing page at /labs/buildspool/ for solo founders, vibe coders and small business owners. The proposed lifetime license costs USD 19 once for one builder, with no free tier. The product direction includes local models, reusable templates and full source export. The primary action, “Try the walkthrough”, reflects the user's tentative preference. This release is a product preview. No checkout, model service or recurring charge is connected.

## Thinking
Give a visitor a tangible sense of ownership by letting them leave with a working example.
Use a modest, explicit one-time price and a dated comparison with Lovable's published monthly Pro price.
Keep model and hosting costs separate from the license and explain the comparison basis.
Make each sample useful without a login and distinguish the scripted walkthrough from live inference.
Use the existing Vercel project, single main branch and directory card convention.
Judge the result by legibility, accessible controls and whether the exported file opens offline.

## Concept and direction
Three concepts scored for originality, fit and feasibility (each out of five): a reel of editable source 5/5/5, a folding desk of paper website components 4/4/5, a typesetter's case of site patterns 4/5/4.
The reel holds the files a builder can take away. Tuning the reel pulls a line of DOM source into view. Use milled graphite, rust-red filament, an uncoated paper ground and stipple. Avoid stock AI icons, fake dashboards and invented purchase activity.
Python roll verified with the archive's roll script, seed 20261130. Paper and Ink; Gloock, Schibsted Grotesk, Space Mono; D WebGL object with static vector fallback; layout 2 type left, art right; text-as-material strings; tune; stipple. Motion 7, density 5, variance 7. Reference rules: Lovable makes the first action clear, Vercel limits actions, Framer shows editable surfaces, Linear prioritizes product hierarchy, Dropbox Brand differentiates sections through plain names. Use the AI/developer tool blueprints.

## Sitemap and sections
Only the new lab is in scope for the updated home-page standard. The existing multi-lab index gets one new card.
| Section | Job | Composition, coordinated motion and art | Source | Done |
| --- | --- | --- | --- | --- |
| Hero | State the offer and let visitors turn the reel | Split spread. H1, H2, S28, text drawn out of the reel | Brief and original art | [x] |
| Walkthrough | Edit a sample brief, inspect the result and download it | Workbench. C5. Keyboard-operated preview and source tabs with a traveling underline and a shared HTML export | Original samples | [x] |
| Process | Show how inputs become files | Split sticky process with three stages. S1, S6, F3. Follow one editable field through the output | Local demonstration | [x] |
| Starters | Choose a useful starting structure | Three specimen sheets. C1. Selection opens the matching walkthrough | Original sample types | [x] |
| Models | Explain how a local model or hosted key would be used | Two-route signal drawing. S6, C14. No model/network calls | Proposed architecture | [x] |
| Handoff | Show how to open, edit and publish the sample | File and code spread. S28, T1. Download or inspect the actual sample | Generated sample | [x] |
| License | Lay out the one lifetime offer and compare license costs | Large ticket and term selector. C7, P3, T6. No payment action | Approved offer and lovable.dev/pricing, 30 Nov 2026 | [x] |
| Questions | Resolve practical limits before launch | Ruled type and native accordions. C4, F7 | Confirmed terms and actual preview behavior | [x] |
| Close | Start a fresh sample or return to the directory | Full-bleed thread sign-off. E2, E4. Repeat the walkthrough CTA | Real internal destinations | [x] |

## Files, build order and checks
Start with tokens/fonts and shell, then hero, interactive walkthrough, process, starters, models, handoff, price, FAQ and closing. Compose the nine files from src/sections/buildspool in the App Router page. Keep artwork, state and download helpers specific to this lab. Add local metadata, code-generated share artwork, prompt/skill provenance and the directory entry. Check types and the updated lint between slices, then build the whole repository. Test 360–1920px, eight viewport heights on desktop, reduced motion, no JS, keys, real export, links, navigation and public Vercel deployment.

## Deviations and verification
The nine sections are implemented. The sample uses three local templates and offers an actual standalone HTML download, with native sample routes for visitors using JavaScript-free browsers. The model routing demonstration makes no inference calls. Hosting and inference are excluded from the proposed license comparison.

At initial publication the existing root directory gained one card. The new archive lint was run unmodified against the lab as a homepage, alongside the repository-wide strict lint, TypeScript and a production Next build. Native Chromium checks covered 360, 390, 768, 1440 and 1920 pixels, including keyboard access, reduced motion, no-JavaScript navigation and file downloads. At 1440 × 900 the page measured 8.68 viewport heights. Starter links were revised after the accessibility scan so their spoken names begin with their visible labels. No checkout credentials, hosted inference, or live payment processing were supplied.

## Full-archive revision plan

Keep the original reel direction and nine-section sequence. Review all sixteen files in the supplied packet, including the embedded starter sources, shader implementations, motion recipes, scaffolding and checks. Prioritize the working example over decorative additions.

- Carry the selected starter and its editable fields from the workbench into the reel, process sheet and final handoff. Deliver the same HTML bytes at both download points.
- Route the hero type along the actual copper strand. Present readable output on small screens and defer the optional WebGL renderer on constrained devices.
- Give the file handoff a live export proof, animate actual license totals and restore the closing return control. Keep the evidence and actions useful with reduced motion or JavaScript disabled.
- Address mobile menu focus, starter fallback links and the lab font budget. Test the whole journey in production-mode Chromium with real downloads and revisited starters, then check the public Vercel alias.


### Archive coverage

| Files read | What was checked against the site |
| --- | --- |
| README-FIRST, PROJECT-INSTRUCTIONS, 00 and 01 | Flat archive map, brief, concept, roll, plan, depth and verification order |
| 02, 03, 04 and 08 | The site studies, measured design tokens and product blueprints informed the demo-first order, the legibility of the source and the distinction between proposed features and working examples. |
| 05 and 10 | Both motion catalogs were checked against the shipped behavior. Decorative movement was replaced where it implied inaccurate data or a disconnected file. |
| 06, 07 and 11 | The code-illustration and WebGL guides and all embedded starter source files were reviewed for reel geometry, poster fallback, loading, lifecycle and accessibility. |
| 09 and 13 | App Router boundaries, static output, font preload behavior, keyboard handling and the embedded build, direction and audit tools were checked. |
| 12 | All embedded recipe implementations were reviewed. The reel, trace, export proof and pricing control adapt the techniques that serve this particular walkthrough. |

### Implemented and verified

The reel, workbench, field trace and export proof use the same starter and draft. The proof contains a source excerpt, illustration, filename and size from the current project. Chromium compared both downloads against the displayed source and opened the saved files offline. Edited names with punctuation and accented characters, keyboard tabs, per-starter draft restoration, browser Back/Forward and the three JavaScript-free starter links were exercised.

All nine sections rendered. The page measured 7,831 px at 1440 × 900 (8.70 viewports). Desktop and touch layouts were checked from 320 to 1920 px. The three scroll treatments are the sticky field trace (S1), progressive cable drawing (S6), and curved source lettering (S28). The pricing chart uses a fixed dollar scale across all periods. The closing progress ring follows the document. Reduced motion preserves controls and final values; the reel’s SVG was tested under constrained networks, low device memory, missing WebGL and WebGL context loss.

The production Next build and TypeScript passed. The repository and the supplied strict lab lint reported zero errors and warnings. The production desktop Lighthouse run measured 0.3 s LCP and zero CLS in the local test environment. The Chromium filmstrip was unavailable for an overall performance score. The Buildspool route fetched three font files.
