import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Buildspool. Build a site. Keep the source.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function OpenGraphImage() {
  const font = await readFile(path.join(process.cwd(),"src/app/labs/buildspool/fonts/gloock-social.woff"));
  return new ImageResponse(<div style={{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",height:"100%",background:"#f6f1e7",color:"#201f19",padding:64}}>
    <div style={{display:"flex",flexDirection:"column",width:580,height:"100%",justifyContent:"space-between"}}>
      <div style={{display:"flex",fontSize:33}}>Buildspool</div>
      <div style={{display:"flex",flexDirection:"column",fontFamily:"Gloock",fontSize:86,lineHeight:1.04,letterSpacing:-5}}><span>Build a site.</span><span>Keep the source.</span></div>
      <div style={{display:"flex",fontSize:23}}>AI builder preview · $19 lifetime license</div>
    </div>
    <svg width="460" height="460" viewBox="0 0 460 460" aria-hidden="true">
      <g transform="rotate(-24 230 225)">
        <ellipse cx="233" cy="159" rx="124" ry="68" fill="#383a33" stroke="#211f19" strokeWidth="4"/>
        {Array.from({length:33},(_,i)=><ellipse key={i} cx="231" cy={171+i*2.9} rx="99" ry="51" fill="#bc4524" stroke={i%2?"#f4854c":"#9b301a"} strokeWidth="2.2"/>)}
        <path d="M136 251Q86 247 57 298T24 340" fill="none" stroke="#b64121" strokeWidth="4"/>
        <ellipse cx="231" cy="274" rx="124" ry="65" fill="#45453c" stroke="#1e201a" strokeWidth="4"/>
        <ellipse cx="231" cy="283" rx="124" ry="65" fill="#6d6d5e" stroke="#1e201a" strokeWidth="3"/>
        <ellipse cx="231" cy="283" rx="69" ry="36" fill="#494a3e" stroke="#949381" strokeWidth="3"/>
        <ellipse cx="231" cy="283" rx="34" ry="19" fill="#22231e" stroke="#a4a28e" strokeWidth="5"/>
      </g>
    </svg>
  </div>,{...size,fonts:[{name:"Gloock",data:font,weight:400}]});
}
