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

type DrawingPoint = readonly [number, number, number];
const projection = ([x, y, z]: DrawingPoint) => [338 + x * 1.04 - y * .83, 283 + x * .34 + y * .47 - z * 1.05];
const vertices = (...points: DrawingPoint[]) => points.map((p) => projection(p).join(",")).join(" ");
const trace = (...points: DrawingPoint[]) => points.map((p, i) => (i === 0 ? "M" : "L") + projection(p).join(" ")).join(" ");
const plane = (x: number, y: number, w: number, h: number, z: number) =>
  vertices([x, y, z], [x+w,y,z], [x+w,y+h,z], [x,y+h,z]);

function IdeaPress() {
  const center = projection([40, 14, 111]);
  return <div className={styles.press} data-field-art aria-hidden="true">
    <div className={styles.pressGuide}><span>IF / 01</span><span>OBSERVE · JOIN · TEST</span></div>
    <svg viewBox="0 0 680 434" aria-hidden="true" focusable="false" className={styles.pressSvg}>
      <g fill="none" stroke="#82a5aa" strokeWidth="1" opacity=".47">
        <path d="M24 56V32h24m584 0h24v24M24 371v24h24m584 0h24v-24"/>
        <ellipse cx="338" cy="207" rx="250" ry="133" strokeDasharray="4 11"/>
        <ellipse cx="338" cy="207" rx="289" ry="157"/>
        <path d="M42 207h596M338 36v349" strokeDasharray="2 8"/>
      </g>
      <g fill="#aac2bc" opacity=".48">
        {Array.from({length:42},(_,i)=><circle key={i} cx={44+(i*97)%595} cy={51+(i*103)%325} r={i%5===0?1.8:.9}/>)}
      </g>
      <polygon points={vertices([-151,-97,0],[142,-97,0],[142,110,0],[-151,110,0])} fill="#111d26" stroke="#80a1a3" strokeWidth="1"/>
      <polygon points={vertices([-151,110,0],[142,110,0],[142,110,-22],[-151,110,-22])} fill="#314d55" stroke="#82a6a8"/>
      <polygon points={vertices([142,-97,0],[142,110,0],[142,110,-22],[142,-97,-22])} fill="#22353c" stroke="#82a6a8"/>
      <g fill="none" stroke="#668891" strokeWidth="1.1" opacity=".85">
        {[-128,-93,-58,-23,12,47,82,117].map((x)=><path key={x} d={trace([x,-94,1],[x,107,1])}/>)}
        {[-68,-36,-4,28,60,92].map((y)=><path key={y} d={trace([-149,y,1],[141,y,1])}/>)}
      </g>
      <g data-field-press-post fill="none" stroke="#b8cbbe" strokeWidth="1.2" strokeDasharray="4 7" opacity=".7">
        <path d={trace([-109,-72,4],[-109,-72,111])}/>
        <path d={trace([109,71,4],[109,71,111])}/>
        <path d={trace([109,-72,4],[109,-72,111])}/>
        <path d={trace([-109,71,4],[-109,71,111])}/>
      </g>
      <g data-field-part>
        <polygon points={plane(-112,-70,220,140,48)} fill="#26474e" stroke="#b5d5cc" strokeWidth="1.7"/>
        <polygon points={vertices([-112,70,48],[108,70,48],[108,70,37],[-112,70,37])} fill="#365e65" stroke="#b5d5cc"/>
        <polygon points={vertices([-82,-47,49],[-9,-47,49],[-2,15,49],[-76,15,49])} fill="#83bfb6" stroke="#d0e4d8"/>
        <polygon points={vertices([22,-36,49],[80,-53,49],[87,13,49],[33,33,49])} fill="#f1916f" stroke="#f6d0b3"/>
      </g>
      <g data-field-part>
        <polygon points={plane(-112,-70,220,140,111)} fill="#f1ebce" stroke="#faf4dc" strokeWidth="1.6"/>
        <polygon points={vertices([-112,70,111],[108,70,111],[108,70,101],[-112,70,101])} fill="#b8b295" stroke="#f1ebce"/>
        <polygon points={vertices([108,-70,111],[108,70,111],[108,70,101],[108,-70,101])} fill="#8e9177" stroke="#f1ebce"/>
        <g fill="none" stroke="#667766" strokeWidth="1" opacity=".64">
          {[-46,-24,-2,20,42].map((y)=><path key={y} d={trace([-98,y,112],[97,y,112])}/>)}
          <path d={trace([-98,-55,112],[-98,52,112],[96,52,112],[96,-55,112],[-98,-55,112])}/>
        </g>
        <polygon points={vertices([-77,28,112],[-45,-37,112],[0,-15,112],[40,14,112],[-15,31,112])} fill="#78a89d" stroke="#183c40" strokeWidth="1.5"/>
        <polygon points={vertices([0,-15,112],[54,-38,112],[79,-5,112],[40,14,112],[-15,31,112])} fill="#f29b77" stroke="#183c40" strokeWidth="1.5"/>
        <path d={trace([-87,40,113],[-45,-37,113],[0,-15,113],[54,-38,113],[79,-5,113],[93,-12,113])} fill="none" stroke="#233e3c" strokeWidth="1.5"/>
      </g>
      <path data-field-ink d={trace([-156,98,2],[-94,53,2],[-39,45,49],[-16,32,112],[40,14,112])} fill="none" stroke="#feac82" strokeWidth="3.5" strokeLinecap="round" pathLength="100"/>
      <circle data-field-signal cx={center[0]} cy={center[1]} r="7" fill="#f3926d" stroke="#203d41" strokeWidth="2.6"/>
    </svg>
    <div className={styles.pressPlate}><span>FIG. 01 — THE IDEA PRESS</span><span>TWO INPUTS / ONE TEST</span></div>
  </div>;
}

function Illustration({ scene }: { scene: Scene }) {
  return <div className={styles.figure} data-field-art aria-hidden="true">
    <svg viewBox="0 0 410 234" focusable="false" aria-hidden="true" className={styles.figureSvg}>
      <g fill="currentColor" opacity=".29">{dots.map(({ x, y, r }) =>
        <circle key={x + ":" + y} cx={x} cy={y} r={r} />
      )}</g>
      <path d="M16 29V16H29 M381 16h13v13 M394 205v13h-13 M29 218H16v-13" fill="none" stroke="currentColor"/>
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
            <h1 id="idea-field-title">Make something <em>of what you know.</em></h1>
            <p>Take two things you already understand. Use them to solve one small problem. Then decide how you’d know if your idea works.</p>
            <a href="#challenge" className={styles.primary}>Try a five-minute challenge <DownMark /></a>
            <p className={styles.meta}>No account. No timer. Keep what you make.</p>
          </div>
          <IdeaPress />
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
