# Meow Lab landing page

## Confirmed brief and scope

Meow Lab gives approved applicants 1,000,000 AI credits to use AI models. Applicants must have a registered domain; the founder reviews applications. The user supplied the statement that the startup is backed by Y Combinator. It is treated as supplied brand copy, not independently verified investment research. No funding amount, partner logos, user counts, model roster, expiration dates, approval rate or review deadline are invented.

The user clarified that only a landing page is needed, with no application backend. No email address or endpoint was supplied. The page therefore provides a real downloadable application-preparation checklist and clear application availability information, rather than collecting personal data or displaying a false submission result.

New route: `/labs/meow-lab/`. Existing labs retain their routes; the directory gains one card. Use the existing Next.js/Vercel deployment and push tested source to main. The new route is a distinct URL under the existing origin.

## Documentation read

- The completed code-first-websites ZIP was integrity-checked. Its main skill, design system, illustration playbook and implementation/QA references match the local package by SHA-256.
- Read repository AGENTS.md, README.md, package.json, root layout and GSAP/scroll conventions.
- Read installed Next16.4.6 App Router layouts/pages, Server/Client Components, CSS and metadata guidance before implementation.
- Use the existing @/lib/gsap registration and scoped useGSAP; use server-rendered semantic content with client motion islands.

## Art direction

A generous, nearly white studio surface with dark forest typography and a bright lime credit-mint object. A precise cat-ear mark gives Meow Lab its character without making the page childish. Use the repository's locally licensed Schibsted Grotesk if available; otherwise Public Sans. Strong type scale, restrained rules, one outlined grant number and varied editorial layouts create rhythm. Lime expresses the grant, orange appears only in the supplied YC-backing identifier. Avoid generic dark dashboards, unrelated orbs, repetitive bento layouts and fake customer proof.

Hero: asymmetrical type-left, code-minted credit-object right. Secondary sections alternate broad statements, compact ruled lists, a split process, and a deep-green usage spread. Mobile uses a vertical reading order, smaller art and no pinning.

## Eight meaningful sections

| ID | Visitor question | Content and layout | Motion |
|---|---|---|---|
| meow-hero | What is Meow Lab? | Clear1M grant offer and code-only mint, primary eligibility link | Editorial line arrival, finite original mint sequence |
| meow-grant | What do approved applicants receive? | Large1,000,000 credit statement; approval before allocation; credits are not cash or a token-equivalence claim | Numeral alignment, rule drafting |
| meow-eligibility | Who can apply? | Registered domain, domain ownership, an AI use case to explain in review | Decorative checklist assembly, original domain seal |
| meow-process | How does this happen? | Prepare domain → founder reviews → approved applicant receives credits | Scroll-linked process rail and stage emphasis |
| meow-possibilities | What can the credits help me explore? | Prototype an idea, test workflows, explore model-assisted work; examples do not promise model integrations | Cards settle into alignment on scroll; finite branching art |
| meow-review | What should I prepare for review? | Domain, contact details and short intended-use description; no guaranteed approval or invented SLA | Scroll-linked review-rule progress; finite review-stack art |
| meow-questions | What remains unclear? | Honest answers on approval, credits, providers, terms and application availability | Rule drafting; native keyboard-accessible details |
| meow-apply | What can I do now? | Download a useful application checklist; no collection form | Closing headline composition and rule draw |

Header/footer do not count. Every section has a scoped GSAP treatment, at least four motion families, and at least two meaningful scroll-linked sequences. Reduced motion renders complete static states. No illustration contains buttons, links, inputs, fake controls, hover-required meaning or clicking cursors.

## Implementation and validation

Build scoped page/layout/styles; original illustrations; scoped GSAP motion; working section links and downloadable checklist; directory card; metadata and provenance. Exempt this new route from the repository's global Lenis smoother so it uses native scrolling. Preserve other lab behavior.

Run repository TypeScript, strict source lint, production build, and the skill's motion-manifest checker. The managed local preview relay was unavailable; do not substitute an unsupported local browser service. Inspect the deployed route in the cloud browser, including mobile/wide layouts, section scrolls, native FAQ, download link, keyboard navigation where supported, and visible time-separated animation. Record limits honestly in verification.md. Do not claim browser checks before they occur.
