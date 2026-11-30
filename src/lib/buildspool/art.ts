type SampleKind = "studio" | "launch" | "fieldbook";
type Point = readonly [number, number];

const number = (value: number) => String(Math.round(value * 10) / 10);
const point = (x: number, y: number) => `${number(x)} ${number(y)}`;
const line = (points: readonly Point[]) => points.map(([x,y], i) => `${i ? "L" : "M"}${point(x,y)}`).join("");
const series = (count: number, draw: (n: number) => string) => Array.from({length: count}, (_, n) => draw(n)).join("");

function frame(title: string, background: string, content: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${title}"><rect width="460" height="260" fill="${background}"/>${content}</svg>`;
}

// Widths measured at successive heights describe the potter's turned silhouette.
// Draw the shade ribbons on that same profile so every line stays on the clay.
function vessel(cx: number, profile: readonly Point[], colors: readonly string[], ridges: number[], fluted: boolean) {
  const top = profile[0][0], bottom = profile[profile.length-1][0];
  function radius(y: number) {
    let i = 0;
    while (i < profile.length - 2 && y > profile[i+1][0]) i++;
    const [y0,r0] = profile[i], [y1,r1] = profile[i+1];
    const k = Math.max(0, Math.min(1, (y-y0)/(y1-y0)));
    return r0 + (r1-r0)*(1-Math.cos(Math.PI*k))*.5;
  }
  const lengths = 26;
  const ribbon = (left: number, right: number) => {
    const side = (fraction: number, reverse: boolean): Point[] => Array.from({length:lengths+1}, (_,i) => {
      const y = top + (bottom-top)*(reverse ? 1-i/lengths : i/lengths);
      return [cx+radius(y)*fraction,y];
    });
    return line([...side(left,false), ...side(right,true)]) + "Z";
  };
  const glaze = fluted ? series(11, n => {
    const angle = (-72+n*14.4)*Math.PI/180;
    const stroke: Point[] = Array.from({length:12}, (_,i) => {
      const t=i/11, y=top+(bottom-top)*(.44+.47*t);
      return [cx+radius(y)*Math.sin(angle+.08*t),y+2*Math.cos(angle)];
    });
    return `<path d="${line(stroke)}"/>`;
  }) : "";
  const wheelMarks = ridges.map(y => {
    const r=radius(y)*.99, bend=Math.min(11,r*.15);
    return `M${point(cx-r,y)}q${point(r,bend*2)} ${point(2*r,0)}`;
  }).join("");
  const rim = profile[0][1], depth = Math.max(3, rim*.14);
  let flecks="";
  for(let i=0;i<64;i++){
    const t=((i*37+12)%67)/68, y=top+5+(bottom-top-11)*t;
    const x=cx+radius(y)*(((i*23)%67)/34-.95);
    flecks+=`M${point(x,y)}l.28 .08`;
  }
  return `<g><path d="${ribbon(-1,1)}" fill="${colors[0]}"/><path d="${ribbon(-.91,-.48)}" fill="${colors[1]}" opacity=".55"/><path d="${ribbon(.41,.76)}" fill="${colors[2]}" opacity=".34"/><path d="${ribbon(.76,1)}" fill="${colors[2]}" opacity=".68"/><path d="${wheelMarks}" fill="none" stroke="${colors[2]}" stroke-width="1" opacity=".6"/><g fill="none" stroke="${colors[2]}" stroke-width="1.05" opacity=".64">${glaze}</g><path d="${flecks}" stroke="${colors[2]}" stroke-width=".8" stroke-linecap="round" opacity=".55"/><ellipse cx="${cx}" cy="${top}" rx="${rim}" ry="${number(depth+1)}" fill="${colors[1]}"/><ellipse cx="${cx}" cy="${top}" rx="${number(rim-2.3)}" ry="${number(depth*.7)}" fill="${colors[2]}"/><path d="M${point(cx-rim,top)}q${point(rim,depth*2)} ${point(2*rim,0)}" fill="none" stroke="${colors[1]}" stroke-width="1.7"/></g>`;
}

function pottery() {
  const pitcher = vessel(137,[[72,15],[79,13],[94,14],[106,26],[125,33],[159,31],[191,22],[199,19],[202,20]],["#d89e72","#f1c394","#a16648"],[79,109,115,120,158,161,164,193,198],false);
  const carafe = vessel(237,[[38,19],[43,17],[50,15],[64,15],[77,24],[93,44],[117,51],[151,48],[182,37],[208,23],[215,24],[218,21]],["#b85237","#df7957","#773926"],[44,49,75,80,86,117,121,125,211,215],true);
  const bowl = vessel(324,[[153,51],[159,50],[174,45],[188,33],[198,18],[204,15],[211,18],[215,16]],["#f2dbc1","#ffefdc","#a5806d"],[156,160,173,177,181,199,209,213],false);
  return frame("Three wheel-thrown pieces in clay and pale glaze", "#e5c1a7", `
    <path d="M0 0h277L76 184H0Z" fill="#efd2b5"/><path d="M361 0h58L214 184h-58Z" fill="#eed0b2"/>
    <path d="M0 187q163-10 460-8v81H0Z" fill="#d5ae91"/><path d="M0 188q176-10 460-8" fill="none" stroke="#c4987d"/>
    <path d="M125 196c38-3 65 0 118 9-24 2-94 2-122-3Zm95 13c44-2 120 2 163 13-54 2-124 0-167-4Zm82 1q49-1 92 9-42 4-88-1Z" fill="#ac826a" opacity=".61"/>
    <g fill="none" stroke-linecap="round"><path d="M112 110c-37-17-42 30-8 46" stroke="#9e6244" stroke-width="9"/><path d="M110 108c-34-11-36 29-7 44" stroke="#e2a67a" stroke-width="5"/></g>
    ${pitcher}${carafe}${bowl}
    <path d="M57 232q72-5 111 0m182 1 45 1" fill="none" stroke="#be937a" stroke-width=".8"/>
  `);
}

function relay() {
  const perimeter="M11 0h160l12 12v125l-12 12H11L0 138V11Z";
  const leadLanes = series(7,i=>{
    const y=40+i*10, dy=7+i*.6;
    return `M5 ${y-9}h${14+i%3*4}l${dy} ${dy}H61M122 ${y}h${11+(6-i)%3*5}l${10+i} ${-10-i}H178`;
  });
  const yLanes=series(7,i=>{
    const x=58+i*11;
    return `M${x} 5v${10+i%3*4}l${6-i%3} ${6-i%3}v13M${x} 111v10l-6 6v17`;
  });
  const connectors=series(9,i=>`<path d="M${63+i*6} 41v9m0 52v9M52 ${51+i*6}h9m54 0h9"/>`);
  const coils=series(9,i=>{
    const x=67+i*1.55,y=54+i*1.35,w=43-i*3.1,h=43-i*2.7;
    return `M${x+4} ${y+h}h${w-4}v-${h}H${x}v${h-4}`;
  });
  let rivets="";
  for (const [x,y] of [[12,12],[170,12],[12,136],[170,136]]) {
    rivets+=`<circle cx="${x}" cy="${y}" r="4.4" fill="#efc3ac"/><circle cx="${x}" cy="${y}" r="2.1" fill="#40243f"/>`;
  }
  return frame("Copper traces and a square coil on a relay board", "#332337", `
    <path d="M0 208 331 0h129v19L68 260H0Z" fill="#3f2a41"/>
    <path d="M0 202 365-14M19 260 467-11M220 260l248-151" fill="none" stroke="#806079" stroke-width=".6" opacity=".5"/>
    <g transform="matrix(1.12 .24 -.75 .97 180 28)">
      <path d="${perimeter}" transform="translate(13 15)" fill="#201a29"/>
      <path d="${perimeter}" transform="translate(3 7)" fill="#805266" stroke="#261d2a" stroke-width="3"/>
      <path d="${perimeter}" fill="#925e73" stroke="#d28b8f" stroke-width="2"/>
      <path d="M6 15 15 5h153l10 10v120l-10 10H14l-9-10z" fill="none" stroke="#d18787" stroke-width=".8"/>
      <g fill="none" stroke="#df9d8f" stroke-width="1.65"><path d="${leadLanes}"/><path d="${yLanes}"/></g>
      ${rivets}
      <g stroke="#f7c9a8" stroke-width="3.2">${connectors}</g>
      <path d="M64 43h46l8 8v45l-8 9H63l-8-8V52Z" transform="translate(3 3)" fill="#58354c"/>
      <path d="M64 43h46l8 8v45l-8 9H63l-8-8V52Z" fill="#422d45" stroke="#efad9e" stroke-width="1.4"/>
      <g fill="none" stroke="#eaa086" stroke-width=".9" stroke-linejoin="round"><path d="${coils}"/></g>
      <circle cx="61" cy="50" r="1.8" fill="#fff0cd"/>
      <g fill="#50344b" stroke="#e1b3a3" stroke-width="1"><path d="M21 18h16v6H21zM144 120h15v5h-15zM139 130h15v5h-15z"/></g>
    </g>
  `);
}

// A gently perturbed radial contour is continuous at the seam. Catmull-Rom
// tangents keep the letterpress curves smooth when the map is enlarged.
function contour(cx:number, cy:number, radius:number, phase:number, stretch:number, skew:number) {
  const count=18;
  const pts:Point[]=Array.from({length: count}, (_,i) => {
    const a=i*Math.PI*2/count;
    const r=radius*(1+.115*Math.sin(3*a+phase)+.053*Math.sin(5*a+.8)+.039*Math.cos(2*a+radius*.004));
    return [cx+r*(Math.cos(a)*stretch+Math.sin(a)*skew), cy+r*Math.sin(a)*.79];
  });
  let out=`M${point(...pts[0])}`;
  for(let i=0;i<count;i++){
    const p=pts[i],q=pts[(i+1)%count],before=pts[(i+count-1)%count],after=pts[(i+2)%count];
    out+=`C${point(p[0]+(q[0]-before[0])/6,p[1]+(q[1]-before[1])/6)} ${point(q[0]-(after[0]-p[0])/6,q[1]-(after[1]-p[1])/6)} ${point(...q)}`;
  }
  return out+"Z";
}

function survey() {
  const groups=[
    {x:47,y:32,largest:136,phase:1.3,stretch:1.2,skew:-.3},
    {x:443,y:240,largest:160,phase:2.4,stretch:1.03,skew:.4},
    {x:205,y:279,largest:40,phase:4,stretch:1.5,skew:-.3},
  ];
  const ranges=groups.map(m=>{
    let paths="";
    for(let r=m.largest;r>=8;r-=8){
      const index=r/8;
      const fill=index%5===0?"#c3c89d":index===2?"#a3ac7c":"none";
      const weight=index%5===0?1.2:.68;
      paths+=`<path d="${contour(m.x,m.y,r,m.phase,m.stretch,m.skew)}" fill="${fill}" stroke="#71815c" stroke-width="${weight}"/>`;
    }
    return paths;
  }).join("");
  const grid=series(11,i=>`M${i*46} 0v260`)+series(7,i=>`M0 ${i*46}h460`);
  const route="M78 56q16 20 41 27t38 31q9 16 35 8t37 6q15 18 38 11t39 10q18 21 48 14";
  return frame("An olive topographic survey with a traced walking route", "#d9dcb8", `
    ${ranges}<path d="${grid}" fill="none" stroke="#728263" opacity=".34" stroke-width=".65"/>
    <path d="M273-8q27 30 0 62t-11 45q12 20-18 41t-37 50q-3 25-34 47t-29 36" fill="none" stroke="#b1bb94" stroke-width="11"/>
    <path d="M273-8q27 30 0 62t-11 45q12 20-18 41t-37 50q-3 25-34 47t-29 36" fill="none" stroke="#879b7c" stroke-width="1"/>
    <path d="${route}" fill="none" stroke="#edf0ce" stroke-width="5.5" stroke-linecap="round"/>
    <path d="${route}" fill="none" stroke="#ad5435" stroke-width="2.6" stroke-dasharray="5 4" stroke-linecap="round"/>
    <circle cx="78" cy="56" r="5" fill="#e5e8c9" stroke="#384d3d" stroke-width="2"/><circle cx="354" cy="163" r="7.5" fill="#e5e8c9" stroke="#384d3d" stroke-width="2"/><circle cx="354" cy="163" r="2.8" fill="#ad5435"/>
    <g transform="translate(55 204)" fill="none" stroke="#455a46"><circle r="16" stroke-width=".9"/><path d="M0-21V21m-21-21h42" stroke-width=".8"/><path d="M0-14 4 8 0 4-4 8Z" transform="rotate(18)" fill="#455a46"/></g>
  `);
}

const drawings = { studio: pottery, launch: relay, fieldbook: survey } as const;
const cache: Partial<Record<SampleKind, string>> = {};

export function sampleArt(kind: SampleKind): string {
  return cache[kind] ??= drawings[kind]();
}
