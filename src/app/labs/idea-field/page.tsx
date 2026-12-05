import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { FieldMotion } from "./field-motion";
import { IdeaWorkbench } from "./idea-workbench";
import styles from "./idea-field.module.css";

export const metadata: Metadata = {
  title: "Idea Field · A five-minute creativity lab",
  description: "A free, no-account exercise for students: use what you know, make one idea, and give it a test.",
  alternates: { canonical: "/labs/idea-field/" },
};

type Scene = "seed" | "observe" | "combine" | "constrain" | "test" | "example" | "make" | "carry";
const artText: Record<Scene, string> = {
  seed: "PLATE 01 / THE FIRST CONNECTION", observe: "PLATE 02 / THE DETAILS",
  combine: "PLATE 03 / BORROW A PROPERTY", constrain: "PLATE 04 / THE LIMIT",
  test: "PLATE 05 / A SIGNAL TO LOOK FOR", example: "PLATE 06 / FROM ROUTE TO NOTE",
  make: "PLATE 07 / A PLACE TO WRITE", carry: "PLATE 08 / ANOTHER START",
};
const dots = Array.from({ length: 72 }, (_, i) => ({
  x: 17 + (i % 12) * 34, y: 17 + Math.floor(i / 12) * 34,
  r: (i * 17) % 9 === 0 ? 1.7 : 0.9,
}));

function Illustration({ scene }: { scene: Scene }) {
  return <div className={styles.figure} data-field-art aria-hidden="true">
    <svg viewBox="0 0 410 234" focusable="false" aria-hidden="true" className={styles.figureSvg}>
      <g fill="currentColor" opacity=".29">{dots.map(({ x, y, r }) =>
        <circle key={x + ":" + y} cx={x} cy={y} r={r} />
      )}</g>
      <path d="M16 29V16H29 M381 16h13v13 M394 205v13h-13 M29 218H16v-13" fill="none" stroke="currentColor"/>
      {scene === "seed" && <>
        <path d="M72 175L116 63 176 103 222 52 308 82 339 150 236 193Z" fill="var(--field-pale)" stroke="currentColor" strokeWidth="1.5"/>
        <g data-field-part><path d="M72 175L176 103l60 90Z" fill="var(--field-green)" stroke="currentColor"/><path d="M176 103l46-51 36 58-22 83Z" fill="var(--field-yellow)" stroke="currentColor"/></g>
        <g data-field-part><path d="M258 110l50-28 31 68-103 43Z" fill="var(--field-blue)" stroke="currentColor"/><path d="M236 193l22-83 81 40Z" fill="none" stroke="currentColor" opacity=".65"/></g>
        <path data-field-ink d="M53 178l19-3 104-72 46-51 36 58 50-28 48 25" fill="none" stroke="var(--field-ink)" strokeWidth="2.5" pathLength="100"/>
        <circle data-field-signal cx="356" cy="107" r="7" fill="var(--field-yellow)" stroke="currentColor" strokeWidth="2"/>
      </>}
      {scene === "observe" && <>
        <path d="M66 116c65-89 208-89 277 0-70 90-212 90-277 0Z" fill="var(--field-pale)" stroke="currentColor" strokeWidth="2"/>
        <circle cx="204" cy="116" r="43" fill="var(--field-blue)" stroke="currentColor" />
        <g data-field-part><path d="M143 116h128M204 55v121" stroke="currentColor" strokeDasharray="4 6"/><circle cx="204" cy="116" r="14" fill="var(--field-green)" stroke="currentColor"/></g>
        <path data-field-ink d="M103 160l29-20m145-46 29-20" stroke="currentColor" strokeWidth="2" pathLength="100"/>
        <circle data-field-signal cx="204" cy="116" r="5" fill="var(--field-yellow)" />
      </>}
      {scene === "combine" && <>
        <path d="M62 72h84v84H62Z" fill="var(--field-blue)" stroke="currentColor"/>
        <circle cx="306" cy="114" r="42" fill="var(--field-yellow)" stroke="currentColor"/>
        <g data-field-part><path d="M139 101l63-38 61 38v38l-61 36-63-36Z" fill="var(--field-green)" stroke="currentColor" strokeWidth="2"/></g>
        <g data-field-part><path d="M163 118l39-25 39 25-39 24Z" fill="var(--field-pale)" stroke="currentColor"/></g>
        <path data-field-ink d="M67 115h73l62-30 62 30h76" fill="none" stroke="currentColor" strokeWidth="2" pathLength="100"/>
        <circle data-field-signal cx="202" cy="85" r="5" fill="var(--field-yellow)" />
      </>}
      {scene === "constrain" && <>
        <path d="M67 54h276v126H67Z" fill="var(--field-pale)" stroke="currentColor"/>
        <g data-field-part><path d="M94 152l60-80 64 63 44-46 48 63Z" fill="var(--field-blue)" stroke="currentColor" /></g>
        <g data-field-part><path d="M136 86h143v64H136Z" fill="none" stroke="currentColor" strokeWidth="2" /></g>
        <path data-field-ink d="M136 75h143m-143-7v14m143-14v14m12 4v64" fill="none" stroke="currentColor" strokeWidth="2" pathLength="100"/>
        <circle data-field-signal cx="279" cy="150" r="7" fill="var(--field-yellow)" stroke="currentColor"/>
      </>}
      {scene === "test" && <>
        <path d="M55 156h301M55 156V66" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M72 142L140 127 208 118 279 103 339 82" fill="none" stroke="currentColor" strokeDasharray="4 7"/>
        <path data-field-ink d="M72 144l68-31 68 12 71-54 60 10" fill="none" stroke="currentColor" strokeWidth="3" pathLength="100"/>
        <g data-field-part><circle cx="140" cy="113" r="7" fill="var(--field-blue)" stroke="currentColor"/><circle cx="208" cy="125" r="7" fill="var(--field-blue)" stroke="currentColor" /></g>
        <circle data-field-signal cx="279" cy="71" r="13" fill="var(--field-yellow)" stroke="currentColor" strokeWidth="2"/>
      </>}
      {scene === "example" && <>
        <path d="M86 57h187l49 42v83H86Z" fill="var(--field-pale)" stroke="currentColor" strokeWidth="2"/>
        <g data-field-part><path d="M273 57v42h49M106 77h116m-116 17h82m-82 35h123m-123 18h111" fill="none" stroke="currentColor" opacity=".67" /></g>
        <g data-field-part><path d="M251 125h48v36h-48Z" fill="var(--field-yellow)" stroke="currentColor"/></g>
        <path data-field-ink d="M168 155V116h106v27" fill="none" stroke="currentColor" strokeWidth="2.5" pathLength="100"/>
        <circle data-field-signal cx="274" cy="143" r="6" fill="var(--field-blue)" stroke="currentColor"/>
      </>}
      {scene === "make" && <>
        <path d="M104 57h190v131H104Z" fill="var(--field-pale)" stroke="currentColor" strokeWidth="2"/>
        <g data-field-part><path d="M135 81h101m-101 22h130m-130 22h112m-112 22h117" fill="none" stroke="currentColor" strokeWidth="2"/></g>
        <path data-field-ink d="M267 157l49-67 15 11-48 68-19 9Z" fill="var(--field-yellow)" stroke="currentColor" strokeWidth="2" pathLength="100"/>
        <circle data-field-signal cx="270" cy="174" r="6" fill="var(--field-blue)" stroke="currentColor"/>
      </>}
      {scene === "carry" && <>
        <path d="M66 147l71-64 65 39 70-57 72 73-72 49-70-65-65 55Z" fill="var(--field-pale)" stroke="currentColor" strokeWidth="2"/>
        <g data-field-part><path d="M202 122l70-57 72 73-72 49Z" fill="var(--field-green)" stroke="currentColor"/></g>
        <path data-field-ink d="M59 161l78-78 65 39 70-57 76 35" fill="none" stroke="currentColor" strokeWidth="2" pathLength="100"/>
        <path data-field-signal d="M339 90l13 11-17 5" fill="none" stroke="currentColor" strokeWidth="3"/>
      </>}
    </svg>
    <span className={styles.plate}>{artText[scene]}</span>
  </div>;
}

function DownMark() {
  return <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 2v11m-4-4 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

function Step({ id, scene, index, label, title, children }: {
  id: string; scene: Scene; index: string; label: string; title: string; children: ReactNode;
}) {
  return <section id={id} data-field-scene={scene} className={styles.step} aria-labelledby={id + "-title"}>
    <div className={styles.stepCopy}>
      <p className={styles.index}><span>{index}</span>{label}</p>
      <h2 id={id + "-title"}>{title}</h2>
      {children}
    </div>
    <Illustration scene={scene} />
  </section>;
}

export default function IdeaFieldPage() {
  return <FieldMotion>
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.wordmark}>Qofeno Lab <span>/</span> Idea Field</Link>
        <nav aria-label="Idea Field">
          <a href="#observe">The method</a>
          <a href="#challenge">Try it</a>
        </nav>
      </header>
      <main id="main" tabIndex={-1} className={styles.content}>
        <section id="start" className={styles.hero} data-field-scene="seed" aria-labelledby="idea-field-title">
          <div className={styles.heroCopy}>
            <p className={styles.index}><span>01</span>A five-minute lab for students</p>
            <h1 id="idea-field-title">Make something<br className={styles.wideBreak}/> of what<br className={styles.wideBreak}/> you know.</h1>
            <p>Take two things you already understand. Use them to solve one small problem. Then decide how you’d know if your idea works.</p>
            <a href="#challenge" className={styles.primary}>Try a five-minute challenge <DownMark /></a>
            <p className={styles.meta}>No account. No timer. Keep what you make.</p>
          </div>
          <Illustration scene="seed" />
        </section>
        <Step id="observe" scene="observe" index="02" label="Notice" title="Find one detail that matters.">
          <p>Start with a small hassle you’ve actually had: a missed bus, a messy desk, a group project nobody remembers to check. Describe what happened before jumping to why.</p>
          <p className={styles.note}>Try: “I missed the late bus because my schedule was on my dead phone.”</p>
        </Step>
        <Step id="combine" scene="combine" index="03" label="Connect" title="Borrow a rule from somewhere else.">
          <p>A paper clip holds pages together. A timetable tells you what comes next. Ask which useful property of one object could help the other solve your problem.</p>
          <p className={styles.note}>Borrow the grip, not the shape. Borrow the sequence, not the whole schedule.</p>
        </Step>
        <Step id="constrain" scene="constrain" index="04" label="Limit" title="Make the problem smaller.">
          <p>A constraint gives you something specific to design for. Try one pocket, no batteries, only scrap paper, or a friend who has ten seconds to understand it.</p>
          <p className={styles.note}>Pick just one rule. A pile of rules makes it harder to tell which one helped.</p>
        </Step>
        <Step id="test" scene="test" index="05" label="Check" title="Write the test before the pitch.">
          <p>Decide what you could see or count if the idea worked. “A friend can find the right departure in under ten seconds” is more useful than “people will like it.”</p>
          <p className={styles.note}>If the test fails, the result still teaches you something.</p>
        </Step>
        <Step id="worked-example" scene="example" index="06" label="Worked example" title="The last bus, on a scrap of paper.">
          <p>Copy only the last departure onto a small note and clip it to a notebook you already carry.</p>
          <dl className={styles.example}>
            <div><dt>Constraint</dt><dd>It has to work with a dead phone.</dd></div>
            <div><dt>Test</dt><dd>Ask a friend to find the departure on tomorrow’s timetable and compare it to the note.</dd></div>
          </dl>
        </Step>
        <section id="challenge" className={styles.challenge} data-field-scene="make" aria-labelledby="challenge-title">
          <div className={styles.challengeIntro}>
            <div>
              <p className={styles.index}><span>07</span>Your turn</p>
              <h2 id="challenge-title">Make a one-card idea.</h2>
              <p>Start from the prompt or swap it. Write a one-sentence idea, one constraint, and one way to test it.</p>
            </div>
            <Illustration scene="make" />
          </div>
          <IdeaWorkbench />
        </section>
        <Step id="carry" scene="carry" index="08" label="Take it with you" title="Bring one idea back tomorrow.">
          <p>Try the test in the real world, change one thing, and run it again. Keep the useful parts and cross out the rest. That’s how a rough idea becomes knowledge you can use.</p>
          <a href="#challenge" className={styles.textLink}>Back to your idea card <DownMark /></a>
        </Step>
      </main>
      <footer className={styles.footer}><Link href="/">All Qofeno labs</Link><span>Idea Field / Make · test · repeat</span></footer>
    </div>
  </FieldMotion>;
}
