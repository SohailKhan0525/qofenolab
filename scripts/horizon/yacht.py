"""Build the Qofeno lake cutter with Blender 4.3.

Run from the project root: blender -b -t 2 -P scripts/horizon/yacht.py
All geometry is dimensioned relative to a two-unit hull length.
"""
import bpy
import json
import math
from collections import defaultdict
from mathutils import Vector
from pathlib import Path

bpy.ops.wm.read_factory_settings(use_empty=True)
sin, cos, pi = math.sin, math.cos, math.pi
V = Vector
materials = {
    'topsides': ('#103842', .15, .24),
    'keel': ('#713627', .16, .43),
    'teak': ('#bf6c36', .04, .49),
    'walnut': ('#69311e', .02, .37),
    'ivory': ('#ffefce', .04, .32),
    'brass': ('#ecaf56', .63, .24),
    'rigging': ('#423430', .14, .55),
    'portholes': ('#173038', .26, .18),
    'sail-main': ('#f34d1f', 0, .81),
    'sail-main-seams': ('#b63614', 0, .84),
    'sail-main-stitch': ('#ff9453', 0, .77),
    'sail-main-emblem': ('#fff2d6', 0, .85),
    'sail-jib': ('#ffe6b7', 0, .79),
    'sail-jib-seams': ('#d6af7e', 0, .8),
    'sail-pennant': ('#ec3f17', 0, .81),
}

geometry = defaultdict(lambda: ([], []))

# Build parametrically in Y-up coordinates. Store the Blender meshes Z-up.
def patch(name, n, m, sample, invert=False, wrap=False):
    vertices, faces = geometry[name]
    start = len(vertices)
    stride = m if wrap else m + 1
    for i in range(n+1):
        for j in range(stride):
            x, y, z = sample(i/n, j/m)
            vertices.append((x, -z, y))
    for i in range(n):
        for j in range(m):
            a = start + stride*i + j
            d = start + stride*i + (j+1) % stride
            f = (a, a+stride, d+stride, d)
            faces.append(f[::-1] if invert else f)


def tube(name, a, b, radius, tip=None, sides=6):
    a, b = V(a), V(b)
    d = (b-a).normalized()
    axis = (0, 1, 0) if abs(d.y) < .92 else (1, 0, 0)
    x = d.cross(V(axis)).normalized()
    y = d.cross(x)
    tip = radius if tip is None else tip
    def point(t, angle):
        off = x*cos(2*pi*angle) + y*sin(2*pi*angle)
        return a.lerp(b, t) + off*(radius*(1-t) + tip*t)
    patch(name, 1, sides, point, True, True)


def box(name, x, y, z, w, h, d):
    a, b, c = V((w,0,0)), V((0,h,0)), V((0,0,d))
    for first, second, offset in [(a,b,c), (b,c,a), (c,a,b)]:
        for sign in (-1,1):
            def face(u, v):
                return V((x,y,z)) + offset*sign*.5 + first*(u-.5) + second*(v-.5)
            patch(name, 1, 1, face, sign==-1)


# Flared topsides and overhanging ends.
def gunwale(x):
    return .135 + .058*x*x + .024*x


def beam(x):
    return .256 * max(.002, 1 - (.91*x+.09)**2)**.94 * (1-.14*x)


def hull(u, t, side=1):
    x = 2*u-1
    y = gunwale(x) - (.42 - .276*x*x)*t
    z = beam(x)*(1 - .9*t*t)
    return (x*(1-.20*t*t), y, z*side)


def rail(name, side, t, width):
    def strip(u, v):
        x,y,z = hull(u, t, side)
        return (x, y + (v-.5)*width, z+side*.0017)
    patch(name, 24, 1, strip, side < 0)


for side in (-1,1):
    patch('topsides', 26, 6, lambda u,v: hull(u,v*.365,side), side>0)
    patch('keel', 26, 4, lambda u,v: hull(u,.365+v*.635,side), side>0)
    rail('ivory', side, .008, .012)
    rail('brass', side, .073, .007)
    rail('brass', side, .089, .0025)
    for x in (-.57,-.42,.36,.5,.63):
        y, z = gunwale(x)-.066, beam(x)*side
        for ink, w, h, depth in [('brass',.057,.026,.001),('portholes',.05,.020,.002)]:
            def port(u, v):
                a = x + w*(u-.5)
                return a, y+h*(v-.5), (beam(a)*.981+depth)*side
            patch(ink, 2, 1, port, side<0)

patch('topsides', 1, 8, lambda u,v: (hull(0,v)[0],hull(0,v)[1],hull(0,v)[2]*(2*u-1)))
patch('teak', 26, 2, lambda u,v: (2*u-1,gunwale(2*u-1),beam(2*u-1)*(1-2*v)))
for j in range(-5,6):
    patch('walnut', 12, 1, lambda u,v: (2*u-1,gunwale(2*u-1)+.001,
                                        beam(2*u-1)*(j+v*.012)/6),True)

# Varnished coach house, inset smoked glass and skylight.
box('walnut', -.117,.191,0,.543,.11,.294)
box('ivory', -.117,.246,0,.572,.024,.323)
box('teak', -.117,.262,0,.53,.011,.301)
box('walnut',-.238,.279,0,.147,.032,.177)
box('ivory',-.238,.295,0,.155,.011,.187)
for side in (-1,1):
    for x in (-.314,-.202,-.09,.022):
        box('brass',x,.199,side*.149,.086,.051,.006)
        box('portholes',x,.199,side*.153,.077,.042,.004)
    for start,end in [(-.97,-.55),(.42,.96)]:
        def stanchion(x,h):
            return (x,gunwale(x)+h,side*beam(x)*.95)
        for i in range(5):
            x = start+(end-start)*i/4
            tube('brass',stanchion(x,0),stanchion(x,.075),.004,sides=4)
            if i:
                tube('rigging',stanchion(x-(end-start)/4,.075),stanchion(x,.075),.002,sides=4)
    tube('brass',(-.52,.154,.16*side),(-.52,.22,.16*side),.021,.017)
    tube('brass',(-.52,.215,.16*side),(-.52,.23,.16*side),.024)
box('walnut',-.68,.159,0,.23,.026,.21)
box('portholes',-.68,.174,0,.192,.008,.17)

# Spars, stays, spreaders, sheets and masthead.
tube('teak',(.099,.19,0),(.062,2.45,0),.020,.009,10)
tube('walnut',(.092,.371,0),(-1.02,.439,.102),.014,.010,8)
tube('brass',(.062,2.444,0),(.062,2.47,0),.013,.004)
tube('brass',(-1.02,.439,.102),(-1.036,.44,.103),.012,.012)
tube('teak',(.73,.182,0),(1.087,.228,0),.012,.007)
tube('rigging',(.063,2.411,0),(-.978,.18,0),.003,sides=4)
tube('rigging',(.069,2.368,0),(1.083,.223,0),.003,sides=4)
for side in (-1,1):
    a=(.083,1.163,.168*side)
    tube('teak',(.083,1.163,0),a,.008,.005)
    tube('rigging',(.067,2.273,0),a,.0025,sides=4)
    tube('rigging',a,(-.094,.14,.233*side),.0028,sides=4)
    tube('rigging',a,(.197,.15,.211*side),.0028,sides=4)
    tube('rigging',(-.786,.425,.081),(-.742,.18,.161*side),.003,sides=4)
    tube('rigging',(.161,.331,.045),(-.23,.14,.218*side),.003,sides=4)

# Loft fabric between shaped edges. The local belly falls off towards the head.
def main(u,v):
    luff = .07 - .032*v
    leech = -.998 + 1.022*v - .122*sin(v*pi)
    y = .398 + (2.374-.398)*v + .071*(1-u)*(1-v)
    z = (.103*(1-u) + .182*sin(pi*u))*(1-v)**.78
    z += .005*sin(v*19*pi)*sin(u*pi)*(1-v)
    return V((leech*(1-u)+luff*u,y,z))


def jib(u,v):
    foot = .161 + .818*u
    x = foot*(1-v)+(.098+.014*u)*v-.009*sin(v*pi)*u
    y = (.331-.083*u)*(1-v)+2.266*v-.047*sin(pi*u)*(1-v)
    z = (.037*(1-u)+.16*sin(pi*u))*(1-v)**.8
    return V((x,y,z))


def seam(name, surf, a, b, c, d, count=10):
    patch(name,count,1,lambda u,v:surf(a+b*u,c+d*u+.0025*v)+V((0,0,.002)))

for name, surface, rows in [('sail-main',main,18), ('sail-jib',jib,14)]:
    patch(name,12,rows,surface)
    for i in range(1,rows//2):
        seam(name+'-seams',surface,0,1,i*2/rows,0,12)
    for side in (0,.987):
        patch(name+'-seams',1,rows,lambda u,v:
              surface(side+.013*u,v)+V((0,0,.0025)))
    seam(name+'-seams',surface,0,1,.003,0,12)
    seam(name+'-seams',surface,0,1,.011,0,12)
for i in range(1,9):
    seam('sail-main-stitch',main,0,1,i/9+.003,0,12)

# Sew the Qofeno motif onto the curved mainsail, just above the upper panel.
for i in range(16):
    def spoke(u,v):
        angle=i*pi/8
        x=.025*(u-.5)
        y=.057+v*.103
        t=.648+(y*cos(angle)-x*sin(angle))/1.935
        left=main(0,t).x
        s=(-.211+x*cos(angle)+y*sin(angle)-left)/(main(1,t).x-left)
        return main(s,t)+V((0,0,.004))
    patch('sail-main-emblem',1,4,spoke)


def pennant(u,v):
    return (.06-.32*u,2.44-.091*(1-u)*v+.02*sin(5*u),.038*sin(9*u))
patch('sail-pennant',12,1,pennant)

# Blender computes face splits, surfaces, normals and triangulation.
def linear(v):
    c = int(v,16)/255
    return c/12.92 if c < .04045 else ((c+.055)/1.055)**2.4


def triples(vectors):
    return [round(a,4) or 0 for x,y,z in vectors for a in (x,z,-y)]


def build():
    packets=[]
    for name, (vertices,faces) in geometry.items():
        color, metal, rough = materials[name]
        mesh=bpy.data.meshes.new(name)
        mesh.from_pydata(vertices,[],faces,shade_flat=False)
        mesh.update()
        mesh.calc_loop_triangles()
        obj=bpy.data.objects.new(name,mesh)
        bpy.context.collection.objects.link(obj)
        mat=bpy.data.materials.new(name)
        rgb=tuple(linear(color[i:i+2]) for i in (1,3,5))
        mat.diffuse_color=(*rgb,1)
        mat.metallic,mat.roughness=metal,rough
        mesh.materials.append(mat)
        positions = triples(v.co for v in mesh.vertices)
        indices = []
        for face in mesh.loop_triangles:
            # The flag tip and the deck inlay converge when quantized.
            points = {tuple(positions[3*i:3*i+3]) for i in face.vertices}
            if len(points) == 3:
                indices.extend(face.vertices)
        packets.append(dict(name=name,color=color,metalness=metal,roughness=rough,
                            positions=positions,
                            indices=indices,
                            normals=triples(v.normal for v in mesh.vertices)))
    target=Path(__file__).resolve().parents[2]/'public/labs/horizon/yacht.json'
    target.parent.mkdir(exist_ok=True,parents=True)
    target.write_text(json.dumps(packets,separators=(',',':'))+'\n')
    print(target, target.stat().st_size, 'bytes')


build()
