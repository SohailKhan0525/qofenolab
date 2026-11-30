import { useId, type Ref } from "react";

const steps = (count: number) => Array.from({ length: count }, (_, i) => i);
const radians = (angle: number) => (Math.PI * angle) / 180;

function dotField(count: number) {
  let seed = 821;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return steps(count).map(() => {
    const x = (random() * 29).toFixed(2);
    const y = (random() * 29).toFixed(2);
    return `M${x} ${y}h${(.08 + random() * .32).toFixed(2)}`;
  }).join("");
}

const grainDots = dotField(93);
const holes = [-114, 6, 126];
const fmt = (n: number) => n.toFixed(2);
function circlePoint(r: number, angle: number) {
  return `${fmt(r * Math.cos(radians(angle)))} ${fmt(r * Math.sin(radians(angle)))}`;
}
function windowCurve(center: number, radius = 86) {
  return `M${circlePoint(radius, center - 22)}A${radius} ${radius} 0 0 1 ${circlePoint(radius, center + 22)}`;
}
function bodySide(start: number, end: number, radius: number) {
  const half = fmt(radius * .66);
  return `M${start} ${-radius}H${end}A${half} ${radius} 0 0 1 ${end} ${radius}H${start}A${half} ${radius} 0 0 1 ${start} ${-radius}Z`;
}

// The last cubic has evenly spaced x controls. A fixed t step therefore
// advances a monospaced glyph by the same amount along its paper baseline.
export function looseStrand(turn = 0) {
  const tension = Math.sin(turn);
  const lift = 8 * tension;
  const startY = 421 - lift * .36;
  const firstY = 450 - lift;
  const secondY = 380 + lift * .7;
  const endY = 394 + lift * .18;
  const path = `M235 286C190 316 ${105 - lift} ${335 + lift} 126 375C147 ${422 + lift} 270 379 314 383C367 385 374 ${startY - 11} 400 ${startY}C472 ${firstY} 544 ${secondY} 616 ${endY}`;
  function glyph(t: number) {
    const u = 1 - t;
    const y = u*u*u*startY + 3*u*u*t*firstY + 3*u*t*t*secondY + t*t*t*endY;
    const slope = (u*u*(firstY-startY) + 2*u*t*(secondY-firstY) + t*t*(endY-secondY)) / 72;
    return `translate(${((400 + 216*t) / 6.4).toFixed(3)}cqw, ${((y - 3) / 6.4).toFixed(3)}cqw) rotate(${Math.atan(slope).toFixed(3)}rad) translateY(-100%)`;
  }
  return { path, glyph };
}

export function ReelGround({ wire }: { wire?: Ref<SVGPathElement> }) {
  const id = useId().replace(/[^\w-]/g, "");
  return <svg aria-hidden="true" viewBox="0 0 640 480" fill="none">
    <defs>
      <radialGradient id={`shadow-${id}`}><stop offset="0" stopColor="#3f3327" stopOpacity=".39" /><stop offset=".43" stopColor="#6a614f" stopOpacity=".17" /><stop offset="1" stopColor="#8b806e" stopOpacity="0" /></radialGradient>
      <path id={`wire-${id}`} ref={wire} d={looseStrand().path} />
    </defs>
    <ellipse cx="328" cy="392" rx="211" ry="35" transform="rotate(6 328 392)" fill={`url(#shadow-${id})`} />
    <ellipse cx="382" cy="397" rx="119" ry="13" fill={`url(#shadow-${id})`} />
    <g strokeLinecap="round">
      <use href={`#wire-${id}`} stroke="#96846a" strokeWidth="3.2" opacity=".22" transform="translate(0 3)" />
      <use href={`#wire-${id}`} stroke="#b13c1d" strokeWidth="3" />
      <use href={`#wire-${id}`} stroke="#f2a071" strokeWidth=".8" transform="translate(0 -.6)" />
    </g>
  </svg>;
}

export function ReelDrawing() {
  const id = `reel-${useId().replace(/[^\w-]/g, "")}`;
  const paint = (name: string) => `url(#${id}-${name})`;
  return <svg viewBox="0 0 640 480" aria-hidden="true" fill="none">
    <defs>
      <linearGradient id={`${id}-plate`} x1="0" y1="0" x2="1" y2=".8" gradientUnits="objectBoundingBox">
        <stop stopColor="#a7a498" /><stop offset=".23" stopColor="#77786c" /><stop offset=".42" stopColor="#5b5d53" /><stop offset=".7" stopColor="#35372f" /><stop offset="1" stopColor="#20211d" />
      </linearGradient>
      <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="0.3" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor="#494a40" /><stop offset=".12" stopColor="#b7b6a8" /><stop offset=".2" stopColor="#717365" /><stop offset=".51" stopColor="#34372f" /><stop offset=".79" stopColor="#131510" /><stop offset="1" stopColor="#4c4c41" />
      </linearGradient>
      <linearGradient id={`${id}-wire`} x1="0" y1="0" x2="0.2" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor="#c24b24" /><stop offset=".17" stopColor="#f7894c" /><stop offset=".34" stopColor="#f16d37" /><stop offset=".49" stopColor="#d9481f" /><stop offset=".68" stopColor="#b93617" /><stop offset=".89" stopColor="#7e2a16" /><stop offset="1" stopColor="#4a251a" />
      </linearGradient>
      <linearGradient id={`${id}-hub`} x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor="#c7c4af" /><stop offset=".26" stopColor="#585b50" /><stop offset=".52" stopColor="#33372e" /><stop offset=".72" stopColor="#929182" /><stop offset="1" stopColor="#25261f" />
      </linearGradient>
      <pattern id={`${id}-grain`} width="29" height="29" patternUnits="userSpaceOnUse"><path d={grainDots} stroke="#171810" strokeWidth=".85" strokeLinecap="round" /></pattern>
      <pattern id={`${id}-slots`} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(19)"><rect width="4" height="4" fill="#211e17" /><path d="M0 0V4" stroke="#8e462a" strokeWidth="1.1" /></pattern>
    </defs>
    <g transform="translate(257 186) rotate(36.43)">
      <path d={bodySide(-7, 3, 145)} fill={paint("rim")} stroke="#282922" strokeWidth="1.7" />
      <ellipse cx="3" cy="0" rx="95.7" ry="145" fill={paint("plate")} stroke="#56564a" />
      <ellipse cx="4" cy="0" rx="92.4" ry="140" fill="#393b31" stroke="#989687" strokeWidth="1.1" />
      <ellipse cx="4" cy="0" rx="87.8" ry="133" stroke="#25271f" strokeWidth="2" />
      <path d={bodySide(8, 150, 118)} fill={paint("wire")} stroke="#6f321c" strokeWidth="1.1" />
      {steps(56).map(i => {
        const x = 9 + i * 2.51;
        const rad = 117.4 + Math.sin(i * 1.93) * .57;
        const path = `M${fmt(x)} ${fmt(-rad)}A${fmt(rad * .66)} ${fmt(rad)} 0 0 0 ${fmt(x + 1.4)} ${fmt(rad)}`;
        return <g key={i}><path d={path} stroke="#612815" strokeOpacity=".84" strokeWidth="1.48" /><path d={path} transform="translate(.83 -.4)" stroke="#ffc891" strokeOpacity={i % 5 === 0 ? ".87" : ".6"} strokeWidth=".75" /></g>;
      })}
      <path d={bodySide(8, 147, 118)} fill={paint("grain")} opacity=".19" />
      <path d={bodySide(145, 156, 145)} fill={paint("rim")} stroke="#22251d" strokeWidth="1.6" />
      <ellipse cx="153" cy="0" rx="95.5" ry="144.7" stroke="#a6a694" opacity=".67" />
      <g transform="translate(156) scale(.66 1)">
        <circle r="144" fill={paint("plate")} stroke="#24261e" strokeWidth="2" />
        <circle r="143" fill={paint("grain")} opacity=".54" />
        <circle r="139" stroke="#ceceba" opacity=".72" strokeWidth="1.35" />
        <circle r="136.1" stroke="#24271f" opacity=".9" strokeWidth="1.5" />
        <circle r="132.8" stroke="#868579" opacity=".65" />
        <circle r="118" stroke="#26291f" strokeDasharray="1.2 2" opacity=".78" />
        <g data-face="">
          {holes.map(angle => <g key={angle}>
            <path d={windowCurve(angle)} stroke="#b1afa0" strokeWidth="35" strokeLinecap="round" transform="translate(.9 1.4)" />
            <path d={windowCurve(angle)} stroke="#20221b" strokeWidth="33.5" strokeLinecap="round" />
            <path d={windowCurve(angle)} stroke={paint("slots")} strokeWidth="25" strokeLinecap="round" transform="translate(-1.8 -1.1)" />
          </g>)}
          {steps(3).map(i => <g key={i} transform={`rotate(${i * 120 + 62}) translate(111)`}>
            <circle r="5.2" fill={paint("hub")} stroke="#24251f" /><path d="M-2.3 .6 2.2 -.6" stroke="#21241b" strokeWidth="1.4" strokeLinecap="round" />
          </g>)}
          <g transform="rotate(-18)"><path d="M-2 -126h4v11h-4z" fill="#e97441" /><path d="M-8 -124v6m16-6v6" stroke="#bcb9a4" strokeWidth="1.5" /></g>
        </g>
        <circle r="56" stroke="#20231d" strokeWidth="1.8" /><circle r="53.3" stroke="#9a9a89" strokeOpacity=".85" />
        <circle r="44" fill={paint("hub")} stroke="#20221a" strokeWidth="2.5" />
        <circle r="36" fill="#66695c" stroke="#a5a694" strokeWidth="1.2" />
        <circle r="31" fill="#25271f" stroke="#3c4136" strokeWidth="2" />
        <circle r="24.5" fill="#141710" /><path d="M-15 17A23.5 23.5 0 0 0 21-9" stroke="#777867" strokeWidth="2.5" />
      </g>
    </g>
  </svg>;
}

export function BuildspoolCover() {
  return <svg aria-hidden="true" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice">
    <rect width="640" height="400" fill="#e8e2d3" />
    <svg aria-hidden="true" x="-30" y="-41" width="687" height="486" viewBox="0 0 640 480"><ReelGround /><ReelDrawing /></svg>
  </svg>;
}
