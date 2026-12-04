import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { MeowMotion } from "@/components/meow/MeowMotion";
import { HeroMint, DomainSeal, UsageBranches, ReviewStack } from "@/components/meow/MeowIllustrations";
import { MeowMark } from "@/components/meow/MeowMark";
import { MeowNavigation } from "@/components/meow/MeowNavigation";
import { siteOrigin } from "@/lib/urls";
import styles from "./meow.module.css";

const title = "Meow Lab — Your domain. A million possibilities.";
const description = "Have a registered domain and an idea? Meow Lab reviews applications and gives approved builders 1,000,000 AI credits to explore AI models.";
const url = `${siteOrigin}/labs/meow-lab/`;
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, type: "website", url, siteName: "Meow Lab" },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#f7f8f2", colorScheme: "light" };

const questions = [
  ["Who is the program for?", "People who own a registered domain and want to build or explore with AI. Your domain is the starting point; each application is reviewed before a grant is approved."],
  ["Does owning a domain guarantee credits?", "No. Domain registration makes you a potential applicant, but approval follows a human review. Approved applicants receive 1,000,000 AI credits."],
  ["Are credits the same as cash or tokens?", "No. Credits are an allowance for AI model usage. One credit is not a stated cash value or a fixed number of tokens. Check the applicable usage rates before using a grant."],
  ["Which models and terms are included?", "A model roster, usage rates, grant expiration and other detailed terms are not published on this page. Those details need to be clear before you use your credits."],
  ["Can I submit an application here?", "This page introduces the program and helps you prepare. It does not collect applications yet. The downloadable checklist is a preparation guide; downloading it does not submit an application."],
];

function Check() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="m6 12 4 4 8-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Spark({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true" focusable="false"><path d="M40 4v72M4 40h72M14.5 14.5l51 51m0-51-51 51" stroke="currentColor" strokeWidth="10" /></svg>;
}

export default function MeowLabPage() {
  return <div className={styles.page}>
    <MeowMotion>
      <MeowNavigation />
      <main id="main" tabIndex={-1}>
        <section id="meow-hero" className={`${styles.hero} ${styles.width}`} aria-labelledby="meow-title">
          <div className={styles.heroCopy}>
            <div className={styles.backing} data-meow-kicker><span className={styles.yc} aria-hidden="true">Y</span><span>Backed by Y Combinator</span></div>
            <h1 id="meow-title"><span data-meow-line>Your domain.</span><br /><span data-meow-line>A million</span><br /><span data-meow-line className={styles.heroLast}>possibilities<span className={styles.period}>.</span></span></h1>
            <p className={styles.heroDescription}>You bring the domain and the idea.<br className={styles.desktopBreak} /> We bring <strong>1,000,000 AI credits</strong>—once your application is approved.</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#meow-eligibility">Check your eligibility</a>
              <a className={styles.textLink} href="#meow-process">How it works</a>
            </div>
            <p className={styles.heroNote}><span className={styles.noteLine} aria-hidden="true" />Registered domain. Human review. Room to build.</p>
          </div>
          <div className={styles.heroVisual}>
            <HeroMint />
            <p className={styles.artCaption}>A domain is just the beginning.</p>
          </div>
          <div className={styles.heroFoot}><span>A LITTLE HEAD START. A LOT OF WHAT’S NEXT.</span><span>Built for people with an idea.</span></div>
        </section>

        <section id="meow-grant" className={`${styles.grant} ${styles.width}`} aria-labelledby="grant-title">
          <div className={styles.sectionTop}><p className={styles.eyebrow}>THE CREDIT GRANT</p><span className={styles.smallLabel}>More space to explore.</span></div>
          <h2 id="grant-title">Your next idea deserves<br />a proper starting point.</h2>
          <div className={styles.grantAmount}>
            <span className={styles.grantNumber} data-meow-grant-number aria-label="One million">1,000,000</span>
            <div className={styles.grantUnit}><Spark /><span>AI credits<br /><small>after approval</small></span></div>
          </div>
          <span className={styles.rule} data-meow-rule aria-hidden="true" />
          <div className={styles.grantBottom}><p>A grant to put toward AI model usage.<br />So you can spend more time exploring the idea.</p><p>One registered domain is where the conversation starts. A human review comes before the credits.</p></div>
        </section>

        <section id="meow-eligibility" className={styles.eligibility} aria-labelledby="eligibility-title">
          <div className={`${styles.width} ${styles.split}`}>
            <div className={styles.sectionCopy}>
              <p className={styles.eyebrow}>A GOOD PLACE TO START</p>
              <h2 id="eligibility-title">Got a domain?<br />You’ve got a<br /><span className={styles.underlined}>starting point.</span></h2>
              <p>You don’t need to have every answer. Start with a domain you own and a clear sense of what you’d like to explore.</p>
              <div className={styles.sealArt}><DomainSeal /></div>
            </div>
            <div className={styles.criteria}>
              <p className={styles.listIntro}>Here’s what the program starts with.</p>
              <article className={styles.criterion}><span data-meow-check className={styles.check}><Check /></span><div><h3>A registered domain</h3><p>Your own place on the internet. Have the domain name ready when you prepare your application.</p></div></article>
              <article className={styles.criterion}><span data-meow-check className={styles.check}><Check /></span><div><h3>A person behind it</h3><p>You own the domain and can help establish that ownership if it is requested during review.</p></div></article>
              <article className={styles.criterion}><span data-meow-check className={styles.check}><Check /></span><div><h3>An idea to explore</h3><p>A short description of what you’d like to build or try with AI gives your application useful context.</p></div></article>
              <p className={styles.asideNote}>A domain opens the conversation.<br />It doesn’t guarantee approval.</p>
            </div>
          </div>
        </section>

        <section id="meow-process" className={`${styles.process} ${styles.width}`} aria-labelledby="process-title">
          <div className={styles.processIntro}>
            <p className={styles.eyebrow}>FROM DOMAIN TO DOING</p>
            <h2 id="process-title">A simple path.<br />A human in<br />the loop.</h2>
            <p>No automatic promises. Your application is reviewed before a credit grant is awarded.</p>
            <div className={styles.processStamp}><MeowMark /><span>Less guessing.<br />More getting started.</span></div>
          </div>
          <div className={styles.processTrack}>
            <div className={styles.trackBackground} aria-hidden="true"><span data-meow-process-rail /></div>
            <ol className={styles.steps}>
              <li data-meow-process-step><span className={styles.stepMark} data-meow-step-mark aria-hidden="true">1</span><div><span className={styles.stepLabel}>PREPARE</span><h3>Bring your domain.</h3><p>Get your domain name, contact details and a short description of your idea together.</p><span className={styles.stageDetail}>A clear starting point</span></div></li>
              <li data-meow-process-step><span className={styles.stepMark} data-meow-step-mark aria-hidden="true">2</span><div><span className={styles.stepLabel}>REVIEW</span><h3>A real person takes a look.</h3><p>The founder reviews applications. Domain ownership and the intended use provide context for the decision.</p><span className={styles.stageDetail}>Considered individually</span></div></li>
              <li data-meow-process-step><span className={styles.stepMark} data-meow-step-mark aria-hidden="true">3</span><div><span className={styles.stepLabel}>BUILD</span><h3>Turn approval into possibility.</h3><p>Approved applicants receive 1,000,000 AI credits to use with the models available through the program.</p><span className={styles.stageDetail}>Your next chapter</span></div></li>
            </ol>
          </div>
        </section>

        <section id="meow-possibilities" className={styles.possibilities} aria-labelledby="possibilities-title">
          <div className={styles.width}>
            <div className={styles.possibilityHeading}><div><p className={styles.eyebrow}>MADE FOR THE “WHAT IF?”</p><h2 id="possibilities-title">Less staring at the idea.<br /><span>More seeing where it goes.</span></h2></div><Spark className={styles.bigSpark} /></div>
            <div className={styles.possibilityLayout}>
              <div className={styles.branchArt}><UsageBranches /><p>Different directions. One place to begin.</p></div>
              <div className={styles.useCases}>
                <article data-meow-possibility><span className={styles.useGlyph} aria-hidden="true">&lt; / &gt;</span><div><h3>Prototype the first version.</h3><p>Explore the shape of a tool, a product, or an experience you’ve been thinking about.</p></div></article>
                <article data-meow-possibility><span className={styles.useGlyph} aria-hidden="true">∿</span><div><h3>Try a different workflow.</h3><p>See where model-assisted work could help with the research, writing, or thinking you do.</p></div></article>
                <article data-meow-possibility><span className={styles.useGlyph} aria-hidden="true">✳</span><div><h3>Follow a useful question.</h3><p>Make room for experiments before you decide what your idea should become.</p></div></article>
              </div>
            </div>
            <p className={styles.darkNote}>Illustrative ways to explore AI. Available models and credit usage terms need to be confirmed before use.</p>
          </div>
        </section>

        <section id="meow-review" className={`${styles.review} ${styles.width}`} aria-labelledby="review-title">
          <div className={styles.reviewHead}><p className={styles.eyebrow}>MAKE YOUR IDEA EASY TO UNDERSTAND</p><h2 id="review-title">A little context<br />goes a long way.</h2><p>When you’re getting ready, keep it simple. A clear description is more useful than a perfect pitch.</p></div>
          <div className={styles.reviewLayout}>
            <div className={styles.reviewArt}><ReviewStack /></div>
            <div className={styles.reviewList}>
              <article><span className={styles.reviewLine} data-meow-review-line aria-hidden="true" /><span className={styles.reviewLabel}>YOUR DOMAIN</span><h3>The place you’re building from.</h3><p>Have the registered domain you own ready to share.</p></article>
              <article><span className={styles.reviewLine} data-meow-review-line aria-hidden="true" /><span className={styles.reviewLabel}>YOUR IDEA</span><h3>The thing you want to try.</h3><p>A few sentences about your intended AI use are enough to start a useful conversation.</p></article>
              <article><span className={styles.reviewLine} data-meow-review-line aria-hidden="true" /><span className={styles.reviewLabel}>YOUR DETAILS</span><h3>A way to reach the person behind it.</h3><p>Keep a contact email ready for a future application and any follow-up questions.</p></article>
            </div>
          </div>
        </section>

        <section id="meow-questions" className={styles.questions} aria-labelledby="questions-title">
          <div className={`${styles.width} ${styles.faqLayout}`}>
            <div><p className={styles.eyebrow}>GOOD QUESTIONS</p><h2 id="questions-title">Before you<br />take the leap.</h2><p className={styles.faqIntro}>The important details,<br />without the fine-print feeling.</p></div>
            <div className={styles.faqList}>
              <span className={styles.questionRule} data-meow-question-rule aria-hidden="true" />
              {questions.map(([question, answer]) => <details key={question} className={styles.faq}><summary>{question}<span className={styles.faqPlus} aria-hidden="true" /></summary><p>{answer}</p></details>)}
            </div>
          </div>
        </section>

        <section id="meow-apply" className={`${styles.apply} ${styles.width}`} aria-labelledby="apply-title">
          <div className={styles.applyPanel}>
            <div className={styles.applyTop}><span className={styles.eyebrow}>EVERY BIG THING STARTS SOMEWHERE</span><MeowMark /></div>
            <h2 id="apply-title"><span data-meow-apply-line>Your domain.</span><br /><span data-meow-apply-line>Your next move.</span></h2>
            <div className={styles.applyBottom}><div><p>Get your idea ready for review.<br />Start with the application checklist.</p><a className={styles.primary} href="/labs/meow-lab/application-checklist.txt" download="meow-lab-application-checklist.txt">Download the checklist</a></div><p className={styles.applicationNote}>Applications are not collected on this page yet. The checklist helps you prepare—it does not submit an application.</p></div>
            <span className={styles.applyRule} data-meow-apply-rule aria-hidden="true" />
          </div>
        </section>
      </main>
      <footer className={`${styles.footer} ${styles.width}`}>
        <a href="#meow-hero" className={styles.footerBrand}><MeowMark /><span>meow<span className={styles.brandLab}>lab</span></span></a>
        <p>Small starts. Big possibilities.</p>
        <div><Link href="/">Qofeno Lab</Link><a href="#meow-questions">Questions</a><a href="https://github.com/SohailKhan0525/qofenolab/tree/main/src/app/labs/meow-lab">Source</a></div>
      </footer>
    </MeowMotion>
  </div>;
}
