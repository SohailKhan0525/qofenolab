// Indexed lathe profiles form the two flanges, arbor and wound core. All dimensions
// are relative to the outer radius. The poster and this orthographic view share
// a 640 × 480 drawing area, including the point where the loose strand leaves.
const tau = Math.PI * 2;
const slotRadius = 0.61;
const slotHalfAngle = 0.43;
const slotWidth = 0.127;
type Point = [number, number];
type Ring = [number, number, number]; // radius, axial position, material for next face

function reelMesh() {
  const vertices: number[] = [];
  const indices: number[] = [];
  function vertex(x: number, y: number, z: number, nx: number, ny: number, nz: number, surface: number) {
    const index = vertices.length / 7;
    vertices.push(x, y, z, nx, ny, nz, surface);
    return index;
  }
  function quad(a: number, b: number, c: number, d: number) {
    indices.push(a, b, c, a, c, d);
  }
  function lathe(profile: Ring[], segments = 144, cx = 0, cy = 0) {
    for (let j = 1; j < profile.length; j++) {
      const [r0, z0, type] = profile[j - 1];
      const [r1, z1] = profile[j];
      const length = Math.hypot(z1 - z0, r1 - r0);
      const nr = (z1 - z0) / length, nz = (r0 - r1) / length;
      let previous = -1;
      for (let k = 0; k <= segments; k++) {
        const angle = tau * k / segments, x = Math.cos(angle), y = Math.sin(angle);
        const a = vertex(cx + x * r0, cy + y * r0, z0, x * nr, y * nr, nz, type);
        vertex(cx + x * r1, cy + y * r1, z1, x * nr, y * nr, nz, type);
        if (previous >= 0) quad(previous, a, a + 1, previous + 1);
        previous = a;
      }
    }
  }

  // An arc capsule gives each window constant corner radii. Its small bevel
  // catches the key light while the cutout reveals individual filament layers.
  function slotLoop(angle: number, radius: number): Point[] {
    const points: Point[] = [];
    const polar = (a: number, r: number): Point => [r * Math.cos(a), r * Math.sin(a)];
    const start = angle - slotHalfAngle, end = angle + slotHalfAngle;
    const cap = (a: number, offset: number) => {
      const c = polar(a, slotRadius), p = polar(offset, radius);
      return [c[0] + p[0], c[1] + p[1]] as Point;
    };
    for (let i = 0; i < 24; i++) points.push(polar(start + (end - start) * i / 24, slotRadius + radius));
    for (let i = 0; i < 14; i++) points.push(cap(end, end + Math.PI * i / 14));
    for (let i = 0; i < 24; i++) points.push(polar(end - (end - start) * i / 24, slotRadius - radius));
    for (let i = 0; i < 14; i++) points.push(cap(start, start + Math.PI + Math.PI * i / 14));
    return points;
  }
  for (const side of [-1, 1]) {
    const z = side * .732;
    const flange: Ring[] = [
      [.17, .732, 1], [.967, .732, 3], [.987, .726, 3], [1, .714, 2],
      [1, .665, 3], [.986, .649, 2], [.961, .643, 1], [.17, .643, 4],
      [.17, .732, 4],
    ];
    const profile = side > 0 ? [...flange].reverse().map((r, i, reversed): Ring =>
      [r[0], r[1], i + 1 < reversed.length ? reversed[i + 1][2] : r[2]]) :
      flange.map(([r, axial, mat]): Ring => [r, -axial, mat]);
    lathe(profile);
    for (let i = 0; i < 3; i++) {
      const angle = .25 + i * tau / 3;
      const layers = [[slotWidth, z], [slotWidth - .013, z - side * .013],
        [slotWidth - .013, z - side * .074], [slotWidth, z - side * .089]];
      for (let n = 1; n < layers.length; n++) {
        const lo = slotLoop(angle, layers[n - 1][0]), hi = slotLoop(angle, layers[n][0]);
        const dz = layers[n][1] - layers[n - 1][1];
        for (let j = 0; j < lo.length; j++) {
          const next = (j + 1) % lo.length;
          const dx = lo[next][0] - lo[j][0], dy = lo[next][1] - lo[j][1];
          const len = Math.hypot(dx, dy);
          const nx = -dy / len, ny = dx / len;
          const slope = ((hi[j][0] - lo[j][0]) * nx + (hi[j][1] - lo[j][1]) * ny) / dz;
          const norm = Math.hypot(1, slope);
          const wallVertex = (point: Point, depth: number) =>
            vertex(point[0], point[1], depth, nx / norm, ny / norm, -slope / norm, n === 2 ? 7 : 3);
          quad(wallVertex(lo[j], layers[n - 1][1]), wallVertex(lo[next], layers[n - 1][1]),
            wallVertex(hi[next], layers[n][1]), wallVertex(hi[j], layers[n][1]));
        }
      }
    }
  }
  // The face of the wire package remains visible through the flange windows.
  lathe([[.25,-.628,6],[.798,-.628,5],[.815,-.615,5],[.815,.615,5],[.798,.628,6],[.25,.628,4]]);
  // Machined center bushing with a true through-bore and turned seating rings.
  lathe([[.105,-.787,4],[.105,.787,3],[.124,.793,8],[.203,.793,3],[.221,.776,4],
    [.221,.749,3],[.266,.749,3],[.277,.739,4],[.277,.733,4]].reverse()
    .map((p,i,a): Ring => [p[0], p[1], i + 1 < a.length ? a[i + 1][2] : p[2]]));
  lathe([[.105,-.787,8],[.20,-.787,3],[.22,-.772,4],[.22,-.733,4]]);
  for (let i = 0; i < 3; i++) {
    const angle = .25 + Math.PI / 3 + tau * i / 3;
    const x = Math.cos(angle) * .355, y = Math.sin(angle) * .355;
    lathe([[.045,.733,4],[.045,.742,3],[.037,.751,9],[.001,.751,9]], 32, x, y);
  }
  return { vertices: new Float32Array(vertices), indices: new Uint16Array(indices) };
}

const vertexSource = `
attribute vec3 position;
attribute vec3 normal;
attribute float material;
uniform vec2 viewport;
uniform float turn;
varying vec3 point;
varying vec3 normalWorld;
varying float surface;
void main(){
  float co=cos(turn),si=sin(turn);
  mat2 wheel=mat2(co,si,-si,co);
  vec3 p=vec3(wheel*position.xy,position.z);
  point=position;
  normalWorld=vec3(wheel*normal.xy,normal.z);
  surface=material;
  vec2 axis=vec2(.8046,.5938);
  vec2 up=vec2(.5938,-.8046);
  vec2 offset=axis*(p.x*.68+p.z*.733212)+up*p.y;
  float scale=min(viewport.x/640.,viewport.y/480.);
  vec2 px=viewport*.5+(vec2(0.,-7.5)+145.*offset)*scale;
  float depth=dot(p,vec3(-.733212,0.,.68));
  gl_Position=vec4(2.*px.x/viewport.x-1.,1.-2.*px.y/viewport.y,-depth*.42,1.);
}`;

const fragmentSource = `
precision highp float;
varying vec3 point;
varying vec3 normalWorld;
varying float surface;
uniform float turn;
const float pi=3.14159265;
const float tau=6.28318531;
float band(float x,float stepSize,float width) {
  float d=abs(fract(x/stepSize+.5)-.5)*stepSize;
  return 1.-smoothstep(width*.28,width,d);
}
float grain(vec2 p){
  vec3 f=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
  f+=dot(f,f.yzx+19.19); return fract((f.x+f.y)*f.z);
}
void main(){
  float r=length(point.xy);
  float angle=atan(point.y,point.x);
  vec3 n=normalize(normalWorld);
  float type=surface;
  float ar=mod(angle-.25+pi/3.,tau/3.)-pi/3.;
  float da=max(abs(ar)-.43,0.);
  float slot=sqrt(max(.0,r*r+.61*.61-1.22*r*cos(da)))-.127;
  if(type<1.5 && slot<0.) discard;
  vec3 eye=vec3(-.733212,0.,.68);
  vec3 key=normalize(vec3(-.68,.72,.48));
  float diffuse=max(.0,dot(n,key));
  float facing=max(.0,dot(n,eye));
  vec3 reflection=reflect(-eye,n);
  float strip=smoothstep(.14,.68,reflection.y)*(1.-smoothstep(.83,.975,reflection.y));
  float reflected=pow(max(.0,dot(reflection,normalize(vec3(-.67,.1,.72)))),3.);
  vec3 black=vec3(.082,.084,.074), steel=vec3(.43,.426,.391);
  vec3 col;
  if(type>4.5 && type<6.5){
    float radial=angle+turn;
    float phase=type<5.5 ? (point.z+.625)*34.0-angle/tau : (r-.25)*36.;
    float ripple=cos(tau*phase);
    if(type<5.5){
      // Slightly flattened enamelled wire with one narrow edge seam each turn.
      n=normalize(vec3(cos(radial),sin(radial),.7*sin(tau*phase)));
    }
    diffuse=max(.0,dot(n,key));
    vec3 halfVector=normalize(key+eye);
    float enamel=pow(max(.0,dot(n,halfVector)),15.);
    float valley=smoothstep(-.95,-.42,ripple);
    float occlusion=type<5.5 ? .77+.23*smoothstep(.01,.14,.63-abs(point.z)) : .63+.16*smoothstep(-.13,-.014,slot);
    col=mix(vec3(.34,.074,.026),vec3(.972,.303,.127),.19+.81*diffuse);
    col=(col*(.72+.28*valley)+vec3(.32,.19,.09)*enamel)*occlusion;
    // Thin oblique specular gleam on the wire facing the broad fill card.
    if(type<5.5) col+=vec3(.165,.055,.016)*pow(max(.0,cos(radial-2.12)),13.)*(.45+.55*valley);
  } else if(type<1.5){
    float ring=cos(2.*angle+2.*turn+1.);
    float lightField=.50+.25*ring+.14*sin(3.*angle+3.*turn)-.09*r;
    col=mix(black,steel,clamp(lightField,0.,1.));
    col*=.93+.07*smoothstep(.0,.025,max(.0,slot));
    // Concentric burnishing at the outer rim and above the arbor.
    float grooves=band(r,.021,.005)*(smoothstep(.817,.832,r)*(1.-smoothstep(.945,.96,r)));
    grooves+=band(r,.015,.003)*(1.-smoothstep(.284,.31,r));
    col*=1.-.19*grooves;
    col+=vec3(.065)*band(r-.815,1.,.0029);
    col+=vec3(.12)*band(r-.803,1.,.0026);
    float marks=band(angle-.05,tau/108.,.006)*smoothstep(.883,.89,r)*(1.-smoothstep(.912,.919,r));
    float major=band(angle-.05,tau/12.,.006)*smoothstep(.865,.872,r)*(1.-smoothstep(.926,.933,r));
    col=mix(col,vec3(.62,.61,.54),.47*max(marks,major));
    if(abs(ar)<.016 && r>.845 && r<.926)col=vec3(.83,.255,.10);
  } else if(type>7.5 && type<8.5){
    float shine=.52+.31*cos(2.*(angle+turn)+1.);
    col=mix(vec3(.23,.227,.202),vec3(.73,.714,.645),shine);
    col*=1.-.18*band(r,.027,.003);
  } else if(type>8.5){
    float a=.25+pi/3.+floor((angle-.25-pi/3.+pi/3.)/(tau/3.))*(tau/3.);
    vec2 center=.355*vec2(cos(a),sin(a));
    vec2 q=point.xy-center;
    float hexAngle=mod(atan(q.y,q.x)+pi/6.,pi/3.)-pi/6.;
    col=vec3(.49,.48,.425)*(.84+.16*cos(angle+turn));
    if(length(q)*cos(hexAngle)<.019)col=black;
  } else {
    float value=type>6.5 ? .11+.31*diffuse+.11*strip : .12+.53*diffuse+.25*strip+.14*reflected;
    col=mix(black,steel,value);
    if(type>2.5 && type<3.5) col+=vec3(.21,.21,.184)*(.20+.8*strip+.36*diffuse+.33*pow(1.-facing,3.));
    if(type>3.5 && type<4.5) col*=.67;
  }
  float speck=grain(floor((point.xy+vec2(.34,.63)*point.z)*347.));
  col*=.975+.052*speck;
  col+=vec3(.047)*step(.982,speck)-vec3(.032)*step(speck,.04);
  gl_FragColor=vec4(max(col,vec3(.012)),1.);
}`;

export function mountReel(canvas: HTMLCanvasElement, onReady: () => void) {
  const gl = canvas.getContext('webgl', {alpha:true, antialias:true, depth:true, powerPreference:'low-power'});
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
  const shaders: WebGLShader[] = [];
  function compile(type: number, source: string) {
    const shader = gl!.createShader(type);
    if (!shader) return false;
    gl!.shaderSource(shader, source);
    gl!.compileShader(shader);
    shaders.push(shader);
    if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) return false;
    gl!.attachShader(program!, shader);
    return true;
  }
  const compiled = compile(gl.VERTEX_SHADER, vertexSource) && compile(gl.FRAGMENT_SHADER, fragmentSource);
  if (compiled) gl.linkProgram(program);
  const linked = compiled && gl.getProgramParameter(program, gl.LINK_STATUS);
  shaders.forEach(shader => gl.deleteShader(shader));
  if (!linked) { gl.deleteProgram(program); return null; }
  const vertexBuffer = gl.createBuffer(), indexBuffer = gl.createBuffer();
  if (!vertexBuffer || !indexBuffer) {
    gl.deleteBuffer(vertexBuffer); gl.deleteBuffer(indexBuffer); gl.deleteProgram(program);
    return null;
  }
  const mesh = reelMesh();
  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
  gl.useProgram(program);
  const attributes = [['position',3,0],['normal',3,12],['material',1,24]] as const;
  for (const [name, width, offset] of attributes) {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, width, gl.FLOAT, false, 28, offset);
  }
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0,0,0,0);
  const viewport = gl.getUniformLocation(program,'viewport'), rotation = gl.getUniformLocation(program,'turn');
  let angle = 0, pending = 0, lost = false, ready = false, disposed = false;
  function draw() {
    pending = 0;
    if (lost || disposed || gl!.isContextLost()) return;
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.8, 1250 / Math.max(bounds.width, bounds.height));
    const width = Math.max(1, Math.round(bounds.width*dpr)), height = Math.max(1, Math.round(bounds.height*dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width; canvas.height = height;
    }
    gl!.viewport(0,0,width,height);
    gl!.uniform2f(viewport,width,height);
    gl!.uniform1f(rotation,angle);
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
    gl!.drawElements(gl!.TRIANGLES,mesh.indices.length,gl!.UNSIGNED_SHORT,0);
    if (!ready && !gl!.isContextLost()) {
      ready = true; canvas.style.visibility = ''; onReady();
    }
  }
  function schedule() { if (!lost && !disposed && !pending) pending = requestAnimationFrame(draw); }
  function onLost() { lost = true; canvas.style.visibility = 'hidden'; }
  canvas.addEventListener('webglcontextlost',onLost);
  const observer = new ResizeObserver(schedule);
  observer.observe(canvas); schedule();
  return {
    setTurn(radians: number) { if (Number.isFinite(radians) && radians !== angle) { angle=radians; schedule(); } },
    destroy() {
      disposed = true;
      if (pending) cancelAnimationFrame(pending);
      observer.disconnect();
      canvas.removeEventListener('webglcontextlost',onLost);
      gl.deleteBuffer(vertexBuffer); gl.deleteBuffer(indexBuffer); gl.deleteProgram(program);
    },
  };
}
