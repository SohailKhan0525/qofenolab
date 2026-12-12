# Qofeno Horizon verification

Tested on 13 December 2026 (IST). The local Next.js production build included Horizon, the lab directory, the shared layout, fonts and navigation. Playwright ran headless Chromium with software WebGL2. Mobile widths and touch input were emulated. Physical phones and Safari remain untested.

## Blender and rendering

The Blender 4.3.2 export contains 15 material groups, 3,973 vertices and 4,256 triangles. The mesh is 201,723 bytes on disk and approximately 54 kB with gzip. The browser loads the geometry and renderer separately from the HTML. A worker generates two lake views. An intersection observer suspends the rendering loop when the globe leaves the viewport.

| Check | Observed result |
|---|---|
| Framing | Sampled widths from 320 to 1920 px. Rechecked 375 × 812, 390 × 844, 690 × 720, 1024 × 720, 1280 × 720 and 1440 × 900 after adjusting spacing. The hero controls fit both the 375 and 390 px test viewports. |
| Rotation | Right arrow moved the yacht by 15°. Home returned to zero. A quarter-width drag gave 90°. Spin passed 240° on the way back to 90°. The hull and its reflection changed together. |
| Touch | A 90 px horizontal swipe rotated the yacht by 103° in a 390 px phone viewport. A vertical gesture starting on the globe scrolled the document by 149 px. |
| Lighting and playback | Checked dawn and dusk on the rendered globe and on the illustrated fallback. Two screenshots taken 850 ms apart while paused matched byte for byte. Playback changed the next frame. Audio toggled in both directions. |
| Motion preference | With the OS preference set to reduce, the gulls animated, the yacht turned, smooth wheel handling stayed active on desktop and the three chapters retained their scroll sequence. The globe has a manual pause. |
| Fallback | With WebGL2 unavailable, the SVG yacht appeared at both times of day and the spin action disappeared. With JavaScript disabled, the first screen retained the title, illustration and link to the demo. |

## Page checks

| Section | Observed result |
|---|---|
| Demo | The preview moved from 7° to flat. All three scripted samples opened their follow-ups and returned to the first question. The writing chapter linked back to the matching example. |
| Use cases | Notebook markers progressed from 0 to 1. The letter rose from a 28% offset. The compass needle moved from −95° through an overshoot to 48°. All three objects tilted on pointer movement. Reversing scroll restored earlier illustrations. |
| Prompt builder | The output rotated into place. Changes to the task, audience and notes produced matching text on the clipboard. With clipboard access unavailable the text was selected for manual copying. |
| FAQ and updates | Rules expanded from 0 to 1. All four answers opened and closed with Enter. The moon rose from a 68% offset. The copied link matched the Atom URL. |
| Navigation | Tested skip link, anchor focus, mobile menu, Escape with focus return, back to top, switching between desktop and phone layouts, directory navigation and browser back. No page exceptions or console errors were recorded in the interaction runs. |

Run `npm ci`, `npm run lint`, `npm run check`, `npm run build` and `npm start` at the repository root. Open `/labs/horizon/` to repeat the checks. Model regeneration is optional and documented in the README.
