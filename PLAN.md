# Buildspool launch preview

## Brief
One new Next.js landing page at /labs/buildspool/ for solo founders, vibe coders and small business owners. The proposed lifetime license costs USD 19 once for one builder, with no free tier. The product direction includes local models, reusable templates and full source export. The primary action, “Try the walkthrough”, reflects the user's tentative preference. This release is a product preview. No checkout, model service or recurring charge is connected.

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
| Walkthrough | Edit a sample brief, inspect the result and download it | Workbench. C5, C8, T7. Real selected source and HTML file | Original samples | [x] |
| Process | Show how inputs become files | Split sticky process with three stages. S1, S6, F3. Follow one editable field through the output | Local demonstration | [x] |
| Starters | Choose a useful starting structure | Three specimen sheets. C1, C5. Selection opens the matching walkthrough | Original sample types | [x] |
| Models | Explain how a local model or hosted key would be used | Two-route signal drawing. S6, C14. No model/network calls | Proposed architecture | [x] |
| Handoff | Show how to open, edit and publish the sample | File and code spread. S28, T1. Download or inspect the actual sample | Generated sample | [x] |
| License | Lay out the one lifetime offer and compare license costs | Large ticket and term selector. C7, P3, T6. No payment action | Approved offer and lovable.dev/pricing, 30 Nov 2026 | [x] |
| Questions | Resolve practical limits before launch | Ruled type and native accordions. C4, F7 | Confirmed terms and actual preview behavior | [x] |
| Close | Start a fresh sample or return to the directory | Full-bleed thread sign-off. E2, E4. Repeat the walkthrough CTA | Real internal destinations | [x] |

## Files, build order and checks
Start with tokens/fonts and shell, then hero, interactive walkthrough, process, starters, models, handoff, price, FAQ and closing. Compose the nine files from src/sections/buildspool in the App Router page. Keep artwork, state and download helpers specific to this lab. Add local metadata, code-generated share artwork, prompt/skill provenance and the directory entry. Check types and the updated lint between slices, then build the whole repository. Test 360–1920px, eight viewport heights on desktop, reduced motion, no JS, keys, real export, links, navigation and public Vercel deployment.

## Deviations and verification
The nine sections are implemented. The sample uses three local templates and offers an actual standalone HTML download, with native sample routes for visitors using JavaScript-free browsers. The model routing demonstration makes no inference calls. Hosting and inference are excluded from the proposed license comparison.

The existing root directory gained one card. The new archive lint was run unmodified against the lab as a homepage, alongside the repository-wide strict lint, TypeScript and a production Next build. Native Chromium checks covered 360, 390, 768, 1440 and 1920 pixels, including keyboard access, reduced motion, no-JavaScript navigation and file downloads. At 1440 × 900 the page measured 8.68 viewport heights. Starter links were revised after the accessibility scan so their spoken names begin with their visible labels. No checkout credentials, hosted inference, or live payment processing were supplied.
