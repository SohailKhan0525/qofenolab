# Qofeno Horizon verification

Tested on 12 December 2026 with Playwright and headless Chromium, using a local Next.js production build of /labs/horizon/, the lab directory, root layout, shared fonts and real navigation. Other labs were outside this local build. The screen sizes are emulations. No physical phone or Safari results are implied.

## Motion and interaction

| Scope | Observations |
|---|---|
| Hero | Tested 1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024 and 390 × 844. Also inspected the first screen from 320 to 1920 pixels wide. Time-separated frames show the flock moving, the boat sailing and the reflection changing. Repeated samples of the lower water settled to a stable value, changed on scroll and returned on reverse. The dusk layer reached full opacity. Audio switched on and off. |
| Demo | The preview plane moved from 7° to flat. All three sample topics showed their own question and follow-up. The return action restored the first question. Selecting the writing chapter brought the correct sample to the top of the viewport. |
| Use cases | Notebook marker scale went from 0 to 1. The letter moved from 28% down to its resting position. The compass needle rotated from −95° through a small overshoot to 48°. Reversing direction restored the previous illustration. |
| Builder | Sheet rotated from 4° about Z and −9° about Y to flat. Changing the task, audience and notes produced matching text on the clipboard. Disabling the clipboard API exposed selected text for manual copying. |
| FAQ | Lines progressed from 0 through an intermediate width to 1. All four answers were opened and closed with Enter. |
| Launch | The moon moved from a 68% offset to its full height. The copied link matched the public Atom endpoint. Back to top reached the hero. |
| Access | Tested skip link, visible keyboard focus, Escape with focus return on the mobile menu, hash navigation, reduced motion and the route back from the lab directory. Checked illustration and transcript descendants for interactive controls. With JavaScript off the headline, eight content sections, static landscape and feed link remained available. |
| Lifecycle | A local diagnostic read ScrollTrigger.getAll() before and after navigation. Nine triggers initially, six after one-time entrances and still six on resize. Zero with reduced motion and zero on leaving Horizon. Returning created a single set of nine. The diagnostic is excluded from the shipped source. |

## Performance and reproducibility

A 3× CPU throttling run at 1200 × 800 in headless Chromium used one worker for terrain. In this sample the ready canvas appeared around 1.25 s after navigation. The next five seconds contained 258 frame callbacks with a longest interval of 117 ms. Startup had long tasks, including one around 189 ms. These are local measurements. Network and physical-device performance will vary. The worker and bitmap caches are discarded on teardown. Only finite motion and user scroll drive painting.

Run npm ci, npm run check, npm run lint and npm run build from the repository root. Run npm start and open /labs/horizon/. Inspect the opening and end of each motion, navigate by keyboard, test the sample choices and clipboard, resize after returning to the top, then repeat with reduced motion. Screenshots and performance traces were temporary checks and are excluded from the website.
