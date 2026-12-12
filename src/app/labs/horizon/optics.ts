// Local boat space uses positive Y for the mast and X for the bow.
// The same cloth displacement applies to the seams and the sewn emblem.
export const shipVertex = `
precision highp float;
attribute vec3 position, normal;
attribute vec3 dye;
attribute vec3 finish;
uniform mat4 modelViewMatrix, projectionMatrix;
uniform mat3 normalMatrix;
uniform float time;
varying vec3 n,point,paint,surface;
varying float wet;

void main() {
  vec3 pos=position;
  pos.z+=finish.z*.012*sin(6.*pos.y-4.*pos.x+time*2.)*abs(pos.x);
  paint=dye;
  surface=finish;
  point=pos;
  n=normalMatrix*normal;
  wet=pos.y+.009*sin(pos.x*13.+time*2.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
}`;

export const shipFragment = `
precision highp float;
varying vec3 n,point,paint,surface;
varying float wet;
uniform float night;
void main(){
 if(wet<0.) discard;
 vec3 N=normalize(n); if(N.z<0.)N=-N;
 vec3 key=normalize(vec3(-.53,.78,.56));
 vec3 sun=normalize(vec3(.85,.55,-.6));
 float rim=pow(1.-abs(N.z),2.);
 float metal=surface.x;
 float silk=surface.z;
 float ao=mix(.69,1.,smoothstep(0.,.2,wet));
 float fold=silk*(.009*sin(point.y*84.+point.x*7.)+.019*sin(18.*point.y+point.x*3.2)-.10*abs(point.x*point.y));
 float sunlit=max(0.,dot(N,sun));
 float spec=pow(max(0.,dot(normalize(vec3(0.,0.,1.)+key),N)),mix(84.,12.,surface.y));
 vec3 dayLight=vec3(1.,.96,.87);
 vec3 light=mix(dayLight,vec3(.69,.79,1.),night);
 vec3 color=paint*(vec3(.43,.46,.48)+max(0.,dot(N,key))*.65+fold)*ao;
 color+=paint*(vec3(.36,.25,.1)*sunlit + silk*vec3(.19,.085,.04));
 color+=(.14+metal*.65)*spec + rim*vec3(.18,.13,.087);
 color+=metal*pow(max(0.,1.-abs(N.y-.35)),5.)*vec3(.57,.43,.22);
 color+=vec3(.12,.073,.026)*silk*max(0.,point.y-.65);
 color*=light;
 color+=night*vec3(.15,.065,.005)*silk;
 gl_FragColor=vec4(color,1.);
}`;

export const lensVertex = `
attribute vec2 uv,position;
varying vec2 coord;
void main(){coord=uv;gl_Position=vec4(position,0.,1.);}
`;

// The globe samples the boat twice, once directly and once through the lake.
// Reflection rays encounter finer wave spacing as they approach the horizon.
export const lensFragment = `
precision highp float;
varying vec2 coord;
uniform sampler2D dayMap,duskMap,vessel;
uniform float texel;
uniform float time, night, waterline, azimuth;
uniform vec2 look;

float sat(float x){return clamp(x,0.,1.);}
float hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*.1031);
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float band(float x,float center,float width){return 1.-smoothstep(0.,width,abs(x-center));}

void main(){
 vec2 p=coord*2.-1.;
 float r=length(p);
 if(r>=1.)discard;
 float z=sqrt(1.-r*r);
 vec3 N=vec3(p,z);
 // Thick glass, with a narrow inverted reflection at the rim.
 float edge=smoothstep(.82,.998,r);
 float bend=1.-.058*z-.105*pow(edge,5.);
 vec2 uv=.5+p*.5*bend;
 vec2 scene=uv+look*.014+vec2(.016*sin(azimuth),0.);
 float below=max(0.,.405-scene.y);
 float t=time*.51;
 float wave=0.;
 float chop=0.;
 if(below>0.){
    vec2 world=vec2(scene.x*53.,31.)/(1.+below*11.);
    wave=noise(world*vec2(1.1,3.1)+vec2(t,t*.8))-.5;
    chop=noise((world+wave*.09)*vec2(4.,16.)+vec2(-t,t*1.6))-.5;
    scene+=vec2(.021*wave,.022*chop+.048*wave)*below;
 }
 vec3 color=mix(texture2D(dayMap,scene).rgb,texture2D(duskMap,scene).rgb,night);
 float contact=waterline-uv.y;
 float center=uv.x-.49;
 if(below>0.){
    float slope=wave+.5*chop;
    float offset=abs(center)*.09*sin(azimuth);
    float line=contact+sign(center)*offset;
    float shadow=exp(-center*center*26.-line*line*1460.);
    vec2 mirror=vec2(uv.x+.14*slope*(abs(line)+.02),0.);
    mirror.y=waterline+line+.29*slope*sqrt(abs(line)+.003);
    vec4 reflection=texture2D(vessel,mirror);
    float fade=1.-smoothstep(.04,.36,line);
    color=mix(color,reflection.rgb*.87,.76*reflection.a*smoothstep(-.008,.016,line)*fade);
    color=mix(color,vec3(.012,.16,.19),.47*shadow);
    color+=vec3(1.,.84,.64)*smoothstep(.37,.67,slope)*.37;
    color+=vec3(.52,.74,.62)*shadow*smoothstep(.18,.51,chop)*.73;
 }
 vec2 d=vec2(texel,texel);
 vec4 boat=.25*(texture2D(vessel,uv+d)+texture2D(vessel,uv-d)+texture2D(vessel,uv+vec2(-d.x,d.y))+texture2D(vessel,uv+vec2(d.x,-d.y)));
 color=color*(1.-boat.a)+boat.rgb;
 // Light refracted beneath the curved meniscus.
 float water=.292-.072*sqrt(max(0.,1.-p.x*p.x))+.011*wave+.003*chop;
 float bottom=water-uv.y;
 if(bottom>-.005){
    float f=sat(bottom*5.);
    float waterLight=.35+.45*sin(p.x*4.+z*3.)+.2*noise(p*8.+t*.18);
    vec3 aqua=mix(vec3(.058,.37,.39),vec3(.011,.102,.125),smoothstep(0.,.67,f));
    aqua+=vec3(.28,.54,.45)*pow(sat(waterLight),3.)*.6;
    aqua+=vec3(.35,.5,.44)*smoothstep(.74,.99,f);
    color=mix(color,aqua*(1.-.48*night),.88*smoothstep(0.,.035,bottom));
    color+=vec3(.19,.32,.28)*band(bottom,.0001,.0037);
    color+=vec3(.25,.46,.4)*noise(p*50.)*band(bottom,.004,.021);
    color+=.055*noise(vec2(p.x*43.+time*.02,p.y*10.));
    vec2 caustic=vec2(p.x*8.,p.y*18.+5.*p.x*p.x);
    float w=noise(caustic+noise(caustic*.9+t*.23)+t*.23);
    color+=vec3(.076,.16,.13)*pow(sat(w+.085),6.);
    vec2 motes=p*44.;
    vec2 id=floor(motes);
    float size=hash(id);
    color+=vec3(.63,.82,.71)*smoothstep(.92,.99,size)*band(length(fract(motes)-.5),.065,.087);
    
 }
 // Reflections of broad studio softboxes in a curved optical surface.
 vec3 ray=reflect(vec3(0.,0.,-1.),N);
 
 float arc=atan(p.y,p.x);
 float left=band(arc,2.27,.58);
 float right=band(arc,.42,.58);
 float lip=band(r,.958,.028);
 vec3 white=mix(vec3(1.,.998,.95),vec3(.75,.89,1.),night);
 vec3 rim=mix(vec3(.58,.48,.38),vec3(.45,.57,.71),night);
 color*=1.-.42*pow(r,9.);
 color=mix(color,mix(rim,white,.5+.5*sin(arc*8.+.6)),.64*pow(edge,3.));
 float sharp=band(r,.991,.007)+band(r,.94,.006)*.63;
 color+=white*sharp*(.16+left*.58+right*.18);
 float spec=(.6*left+.28*right+.18)*lip;
 spec+=.88*band(arc,2.31+.045*look.x,.35)*band(r,.843+.02*look.y,.041);
 spec+=.47*band(arc,2.1+.04*look.x,.65)*band(r,.824+.02*look.y,.151);
 spec+=.9*band(arc,.39-.032*look.x,.42)*band(r,.913+.024*look.x,.019);
 spec+=.6*band(arc,-1.02,.83)*band(r,.873,.085);
 spec+=.75*band(arc,-2.33,.57)*band(r,.922,.017);
 spec+=.64*band(arc,-.7,.22)*band(r,.84,.013);
 spec+=.83*band(arc,2.37+.035*look.x,.11)*band(r,.77-.029*look.x,.009);
 spec+=.8*band(arc,.65,.48)*band(r,.76+.025*look.x,.048)*band(arc,.69,.14);
 spec+=.38*band(arc,-2.67,.42)*band(r,.803+.025*look.y,.042);
 spec+=.95*band(arc,1.93,.17)*band(r,.951,.007);
 spec+=.15*pow(sat(dot(normalize(vec3(-.82,.62,.17)),ray)),6.);
 color=mix(color,white,sat(spec));
 color+=(hash(gl_FragCoord.xy)-.5)*.015;
 gl_FragColor=vec4(color,1.);
}`;
