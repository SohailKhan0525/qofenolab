# Meow Lab verification

Date: 5 December 2026 (Asia/Calcutta).

## Build and source checks

- `npm ci` completed using the existing lockfile; no dependencies were added.
- `npm run build` passed with Next.js 16.4.6 and generated `/labs/meow-lab` as a static route. The production Vercel build for commit `5e05df831b87f418ddaa1ef26be30f3d55eb30a2` reached READY.
- `npm run check` passed; strict source lint reported 0 errors and 0 warnings across 116 files.
- Prerendered HTML contains eight named Meow sections, one H1 and zero image elements.
- An independent source review confirmed scoped animation cleanup, native fragment links, real download asset, no application collection, and no controls inside the four original SVG illustrations.
- Review found several small labels below 4.5:1 contrast. They now use the darker `--meow-muted` token, approximately 5.69:1 on the page background. The narrow navigation target is now 44px wide, and the hero headline can shrink below 49px on small screens.

## Actual cloud browser observations

Tool: cloud Chrome through `cua_repl`, tab 63. Live URL: https://qofeno.vercel.app/labs/meow-lab/. Browser image size: 1348 × 926; DOM `clientWidth` and `scrollWidth` both 1348. This was a desktop check, not mobile-device emulation.

- Inspected the complete page by scrolling through all eight sections and viewing screenshots of the hero, grant, eligibility/process transition, dark possibilities spread, review stack, FAQ and closing action/footer. No horizontal overflow was present at this width. Typography and illustrations remained legible and aligned.
- Live DOM inspection found 8 sections, 4 illustration wrappers, 0 interactive descendants in illustrations and 0 main-content images.
- Reloaded the hero and sampled the domain ticket over time. Its rendered SVG transform changed from `matrix(0.99663,-0.082,0.082,0.99663,-28.72336,0.04395)` to `matrix(0.99909,-0.04268,0.04268,0.99909,-15.04216,-0.0302)` between observations. Screenshots showed the ticket shifting toward its final position. Later observations showed the complete settled credit mint. This verifies live illustration motion rather than merely an installed GSAP package.
- Grant figure changed from a partial scroll state, rotation -0.2841 degrees and scale 0.9811, to its final aligned state while scrolling.
- Process rail scaleY changed from 0.1685 to 0.8295 on forward scroll, then to 0.5469 on reverse scroll. Native scrolling remained available throughout.
- Possibility row observed mid-transition at y -1.9055px and rotation -0.1386 degrees; review rule observed at scaleX 0.7967. The finite eligibility confirmation marks, drawings, FAQ rule and closing treatment rendered to their final states during full-page inspection.
- Questions navigation updated the fragment to `#meow-questions`. Clicking the domain-approval question expanded its real answer. Pressing Enter collapsed it. Get started navigated to `#meow-apply`.
- Keyboard Tab from the brand reached The grant link. The focused link had a visible solid outline. Native FAQ controls retained their expanded/collapsed accessibility states.
- Followed the footer Qofeno Lab route and returned through the new Meow Lab directory card. The page returned at its canonical route and remained usable. Internal animation-instance counts were not inspected.
- The checklist link points to the real same-origin text asset and has a download filename. A direct cloud-browser visit to https://qofeno.vercel.app/labs/meow-lab/application-checklist.txt displayed the full expected checklist. The download-event listener timed out in the browser tool after the click; completion of a saved browser download is therefore not claimed.
- Application-origin console warnings/errors: none observed. Later logs contained browser-extension metadata errors from a `chrome-extension://` URL, not the application.
- Screenshots were viewed in the tool output; no screenshot artifact or video recording was exported.

## Verification limits

The managed local preview relay was unavailable. Production was inspected after the authorized main-branch publication. The cloud-browser API did not expose viewport resizing or media-preference emulation. A native zoom-shortcut attempt left the DOM width unchanged at 1348, so no narrow/tablet browser result is claimed. Responsive breakpoints and reduced-motion cleanup were reviewed in source, including stable server HTML and reduced-motion static composition, but should still be checked on an actual phone and with the operating system Reduce Motion setting. No duplicate ScrollTrigger-count assertion is claimed. The manifest audit checks static declarations and source signals; it does not replace those remaining runtime checks.

## Product scope

Landing page only. The checklist helps a visitor prepare; it does not submit an application or allocate credits. The supplied Y Combinator backing statement is brand copy from the user and was not independently verified. No model roster, usage price, expiry or approval deadline was invented.
