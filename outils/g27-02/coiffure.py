"""Vidéo 2 : la cliente du salon, vue de dos (Blender piloté en Python, `pip install bpy`).

python3 coiffure.py <plan> <debut> <fin> <pas> <dossier> [largeur] [echantillons]
plans : demi (orbite lente, moitié défaite), tourne (elle commence à se retourner),
        macro (tresses de très près), tour (tour complet, coiffure terminée)
"""
import bpy, math, random, sys, os
import numpy as np
from mathutils import Vector, Matrix, Euler

plan, i0, i1, pas, dossier = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
W = int(sys.argv[6]) if len(sys.argv) > 6 else 720
SPP = int(sys.argv[7]) if len(sys.argv) > 7 else 32
rng = np.random.default_rng(4)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
col = sc.collection

# ---------- matières
def mat(nom, c, rough=.5, metal=0., coat=0., sheen=0., emi=None, force=1., sss=0.):
    m = bpy.data.materials.new(nom); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    lin = tuple(((x/255)/12.92 if x/255 <= .04045 else ((x/255+.055)/1.055)**2.4) for x in c)+(1,)
    b.inputs['Base Color'].default_value = lin
    b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    b.inputs['Coat Weight'].default_value = coat; b.inputs['Sheen Weight'].default_value = sheen
    b.inputs['Subsurface Weight'].default_value = sss
    if emi is not None:
        b.inputs['Emission Color'].default_value = lin; b.inputs['Emission Strength'].default_value = force
    return m
PEAU = mat('peau', (126, 74, 48), .42, sss=.12)
ROSE = mat('rose', (255, 28, 118), .38, sheen=.08)
ROSEF = mat('rosef', (232, 20, 100), .5)
CREME = mat('creme', (255, 240, 222), .7)
OR = mat('or', (240, 178, 74), .2, 1.)
MIROIR = mat('miroir', (255, 232, 222), .25, 0, .6)
AMPOULE = mat('ampoule', (255, 236, 205), .3, emi=1, force=5.)
def cheveu(nom, c1, c2, grain):
    m = mat(nom, c1, .34, coat=.25); nt = m.node_tree; b = nt.nodes['Principled BSDF']
    uv = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (6, 46, 1)
    no = nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1.; no.inputs['Detail'].default_value = 3
    nt.links.new(uv.outputs['UV'], mp.inputs['Vector']); nt.links.new(mp.outputs['Vector'], no.inputs['Vector'])
    bu = nt.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = grain; bu.inputs['Distance'].default_value = .012
    nt.links.new(no.outputs['Fac'], bu.inputs['Height']); nt.links.new(bu.outputs['Normal'], b.inputs['Normal'])
    ra = nt.nodes.new('ShaderNodeValToRGB')
    f = lambda c: tuple((x/255)**2.2 for x in c)+(1,)
    ra.color_ramp.elements[0].color = f(c1); ra.color_ramp.elements[1].color = f(c2)
    ra.color_ramp.elements[0].position = .35; ra.color_ramp.elements[1].position = .7
    nt.links.new(no.outputs['Fac'], ra.inputs['Fac']); nt.links.new(ra.outputs['Color'], b.inputs['Base Color'])
    return m
BRUN = cheveu('brun', (34, 18, 14), (84, 46, 32), .8)
MECHE = cheveu('meche', (214, 14, 92), (255, 86, 156), .7)
BOUCLE = mat('boucle', (58, 32, 23), .45)

def lisse(o):
    for p in o.data.polygons: p.use_smooth = True
def maille(nom, v, f, m, parent=None):
    me = bpy.data.meshes.new(nom); me.from_pydata([tuple(x) for x in v], [], f); me.update()
    o = bpy.data.objects.new(nom, me); col.objects.link(o); me.materials.append(m); lisse(o)
    if parent: o.parent = parent
    return o
def sphere(c, r, m, parent=None, seg=48):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg//2, location=c); o = bpy.context.object
    o.scale = r if hasattr(r, '__len__') else (r,)*3; o.data.materials.append(m); lisse(o)
    if parent: o.parent = parent
    return o
def tore(c, R, r, m, rot=(0, 0, 0), parent=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=96, minor_segments=20, location=c, rotation=rot)
    o = bpy.context.object; o.data.materials.append(m); lisse(o)
    if parent: o.parent = parent
    return o

femme = bpy.data.objects.new('femme', None); col.objects.link(femme)

# ---------- tête, cou, oreilles, cape
R3 = np.array([.80, .96, 1.02])
sphere((0, 0, 0), tuple(R3*.995), PEAU, femme, 96)
sphere((0, .16, -.55), (.60, .70, .62), PEAU, femme)      # bas du visage, lisse, sans traits
def revolution(prof, m, nom, plis=0.):
    n = 160; v = []; f = []
    for (z, rx, ry, y) in prof:
        for k in range(n):
            a = 2*math.pi*k/n
            p = 1+plis*max(0, min(1, (-1.55-z)/1.1))*(math.sin(a*17)+.5*math.sin(a*29+1))
            v.append((rx*p*math.cos(a), y+ry*p*math.sin(a), z))
    for i in range(len(prof)-1):
        for k in range(n):
            f.append((i*n+k, i*n+(k+1) % n, (i+1)*n+(k+1) % n, (i+1)*n+k))
    return maille(nom, v, f, m, femme)
revolution([(-.4, .40, .42, -.03), (-.9, .37, .39, -.05), (-1.25, .41, .42, -.06), (-1.6, .6, .5, -.05)], PEAU, 'cou')
zs = np.linspace(0, 1, 60); prof = []
for t in zs:
    if t < .5:
        u = t/.5; z = -1.24-.42*u**1.9; rx = .47+1.28*u**.85; ry = .47+.36*u**.8
    else:
        u = (t-.5)/.5; z = -1.66-2.3*u; rx = 1.75+.42*math.sin(u*1.5); ry = .83+.34*u
    prof.append((z, rx, ry, -.05))
revolution(prof, ROSE, 'cape', .012)
tore((0, -.05, -1.24), .475, .055, CREME, parent=femme)
for s in (-1, 1):
    o = sphere((s*.80, .10, -.16), (.075, .17, .25), PEAU, femme)
    tore((s*.90, .10, -.60), .20, .022, OR, (math.radians(90), 0, math.radians(80)), femme)

# ---------- repère de la coiffure : tout rayonne autour de G (haut de l'arrière du crâne)
g = np.array([0, -.60, .80]); g /= np.linalg.norm(g)
e1 = np.array([1., 0, 0]); e2 = np.cross(g, e1); e2 /= np.linalg.norm(e2)   # e2 : vers l'avant/bas
if e2[1] > 0: e2 = -e2                                                    # a = 0 vers la nuque
def scalp(a, b, h=0.):
    d = math.cos(b)*g + math.sin(b)*(math.cos(a)*e2+math.sin(a)*e1)
    p = d*R3; n = d/R3; n /= np.linalg.norm(n)
    return p+n*h, n
def bord(a):  # limite des cheveux
    return math.radians(88+7*math.cos(a)**2+(-9 if abs(math.sin(a)) > .75 else 0)*abs(math.sin(a)))

def tresse(C, N, larg, m, tours, nom):
    """tresse à trois brins autour de la ligne C, normale N, largeur variable"""
    n = len(C); T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]
    B = np.cross(T, N); B /= np.linalg.norm(B, axis=1)[:, None]; N = np.cross(B, T)
    L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]
    ph = 2*math.pi*tours*L/L[-1]
    cu = bpy.data.curves.new(nom, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 1.; cu.bevel_resolution = 3; cu.resolution_u = 1
    cu.use_fill_caps = True
    for k in range(3):
        q = ph+2*math.pi*k/3
        P = C + B*(np.sin(q)*larg*.62)[:, None] + N*(np.sin(2*q)*larg*.34)[:, None]
        s = cu.splines.new('POLY'); s.points.add(n-1)
        s.points.foreach_set('co', np.c_[P, np.ones(n)].ravel()); s.points.foreach_set('radius', larg*.52)
    cu.materials.append(m); o = bpy.data.objects.new(nom, cu); col.objects.link(o); o.parent = femme
    return o

NB = 26
complet, defait, libres = [], [], []
Gp = scalp(0, 0, .10)[0]
def pendante(i, x01, m, groupe):
    """tresse qui tombe du nœud jusque dans le dos"""
    r = np.random.default_rng(100+i)
    x = (x01-.5)*2; couche = (i % 3)*.11
    fin = -2.75+.35*abs(x)+r.uniform(-.18, .12)
    P = np.array([Gp+np.array([x*.05, -.02, 0]),
                  Gp+np.array([x*.14, -.24-couche*.6, .10+.06*(1-abs(x))]),
                  Gp+np.array([x*.34, -.46-couche, -.12]),
                  np.array([x*.62, -1.18-couche, -.35]),
                  np.array([x*.86, -1.12-couche*.8, -1.25]),
                  np.array([x*1.0+r.uniform(-.04, .04), -1.20-couche*.6, -2.0]),
                  np.array([x*1.04+r.uniform(-.06, .06), -1.24-couche*.6, fin])])
    n = 330; t = np.linspace(0, 1, n)*(len(P)-1); C = np.zeros((n, 3))
    Q = np.vstack([2*P[0]-P[1], P, 2*P[-1]-P[-2]])
    for j, tt in enumerate(t):
        k = min(int(tt), len(P)-2); u = tt-k; a, b, c, d = Q[k:k+4]
        C[j] = .5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u**3)
    N = np.tile(np.array([x*.35, -1., .1]), (n, 1))
    larg = np.full(n, .078); larg[:25] = np.linspace(.045, .078, 25); larg[-45:] = np.linspace(.078, .05, 45)
    o = [tresse(C, N, larg, m, 21, f'pend{i}')]
    for q, rr in ((286, .072), (298, .075), (310, .072)):
        z = Vector(C[q+2]-C[q-2]).to_track_quat('Z', 'Y').to_euler()
        o.append(tore(tuple(C[q]), rr, .026, OR, z, femme))
    # petite mèche au bout
    o.append(sphere(tuple(C[-1]+np.array([0, 0, -.05])), (.045, .045, .12), m, femme, 16))
    groupe += o
for i in range(NB):
    a = 2*math.pi*(i+.5)/NB                       # 0 = nuque, sens vers +x
    droite = math.sin(a) > 0
    n = 210; t = np.linspace(0, 1, n); be = bord(a)
    b = be+(math.radians(7)-be)*t
    aa = a+.20*np.sin(t*math.pi)*(1 if droite else -1)
    P = [scalp(aa[j], b[j], .035) for j in range(n)]
    C = np.array([p for p, _ in P]); N = np.array([q for _, q in P])
    esp = 2*math.pi/NB*np.sin(b)*.9
    larg = np.minimum(.098, .47*esp); larg[:14] *= np.linspace(.35, 1, 14)
    m = MECHE if i % 6 == 2 or i % 6 == 3 and not droite else BRUN
    o = tresse(C, N, larg, m, 13, f'rang{i}')
    (complet if droite else defait).append(o)
ordre = list(range(NB))
for i in ordre:
    a = 2*math.pi*(i+.5)/NB; droite = math.sin(a) > 0
    x01 = .5+.5*(1-abs(((i+.5) % (NB/2))/(NB/2)-.0))*(1 if droite else -1)*.98
    m = MECHE if i % 6 == 2 or i % 6 == 3 and not droite else BRUN
    pendante(i, x01, m, complet if droite else defait)
# nœud : bagues dorées et chouchou rose
dirg = Vector((0, -.86, .5)); ro = dirg.to_track_quat('Z', 'Y').to_euler()
tore(tuple(Gp+np.array([0, -.10, .03])), .17, .06, ROSE, ro, femme)
tore(tuple(Gp+np.array([0, -.19, .07])), .165, .028, OR, ro, femme)

sphere(tuple(scalp(0, 0, -.02)[0]), (.17, .17, .13), BRUN, femme, 32)

# moitié défaite : boucles serrées, volumineuses
def boucles(nb, nom):
    P = []; Rr = []; K = 44
    while len(P) < nb:
        a = rng.uniform(math.pi, 2*math.pi); b = math.acos(rng.uniform(math.cos(math.radians(90)), 1))
        if b > bord(a): continue
        p, n = scalp(a, b, 0.)
        if p[0] > -.03: continue
        d = n*np.array([1., 1., .9])+np.array([-.45, -.12, .12])+rng.normal(0, .28, 3); d /= np.linalg.norm(d)
        L = rng.uniform(.50, 1.02)*(.8+.3*max(0, -n[0]))
        t = np.linspace(0, 1, K); C = p+d*(L*t)[:, None]; C[:, 2] -= .42*L*t**2; 
        u = np.cross(d, [0, 0, 1.]); u /= np.linalg.norm(u)+1e-6; v = np.cross(d, u)
        w = rng.uniform(5.0, 7.5)*2*math.pi; f0 = rng.uniform(0, 6.28); am = rng.uniform(.030, .055)*np.minimum(1, t*4)
        C += u*(am*np.cos(w*t+f0))[:, None]+v*(am*np.sin(w*t+f0))[:, None]
        C[:, 0] = np.minimum(C[:, 0], -.02+.05*t)
        P.append(C); Rr.append(np.full(K, rng.uniform(.0075, .012))*np.linspace(1, .55, K))
    cu = bpy.data.hair_curves.new(nom); cu.add_curves([K]*nb)
    cu.points.foreach_set('position', np.concatenate(P).ravel()); cu.points.foreach_set('radius', np.concatenate(Rr))
    cu.materials.append(BOUCLE); o = bpy.data.objects.new(nom, cu); col.objects.link(o); o.parent = femme
    return o
libres.append(boucles(5200, 'boucles'))
# base sombre sous les boucles (pas de peau visible)
bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32); o = bpy.context.object
import bmesh
bm = bmesh.new(); bm.from_mesh(o.data)
for vv in list(bm.verts):
    d = np.array(vv.co); d /= np.linalg.norm(d)
    if d[0] > -.02 or math.acos(max(-1, min(1, d@g))) > math.radians(86): bm.verts.remove(vv)
bm.to_mesh(o.data); bm.free(); o.scale = tuple(R3*1.012); o.data.materials.append(BOUCLE); lisse(o); o.parent = femme; libres.append(o)

# ---------- décor : mur crème, miroir rond à ampoules, tablette
YM = 3.1
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 5.2, 0), rotation=(math.radians(90), 0, 0)); bpy.context.object.data.materials.append(CREME)
bpy.ops.mesh.primitive_cylinder_add(vertices=160, radius=2.35, depth=.12, location=(0, YM, .1), rotation=(math.radians(90), 0, 0)); o = bpy.context.object; o.data.materials.append(MIROIR); miroir = [o]
miroir.append(tore((0, YM-.05, .1), 2.42, .17, ROSE, (math.radians(90), 0, 0)))
for k in range(18):
    a = 2*math.pi*k/18
    miroir.append(sphere((2.42*math.cos(a), YM-.26, .1+2.42*math.sin(a)), .115, AMPOULE, None, 24))
bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 3.0, -3.0), scale=(9, 1.6, .5)); o = bpy.context.object; o.data.materials.append(ROSEF)
for x, h, r, m in ((-2.35, .9, .22, CREME), (-1.75, .55, .3, OR), (2.0, .7, .26, CREME), (2.55, 1.1, .17, ROSE)):
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=r, depth=h, location=(x, 2.7, -2.75+h/2)); o = bpy.context.object; o.data.materials.append(m)
    bv = o.modifiers.new('b', 'BEVEL'); bv.width = .06; bv.segments = 4; lisse(o)
    sphere((x, 2.7, -2.75+h+.08), r*.45, OR if m != OR else CREME, None, 24)

# sol
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, -4.1)); bpy.context.object.data.materials.append(CREME)
# ---------- lumière
def aire(loc, cible, taille, force, c):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = force; l.size = taille; l.color = c
    o = bpy.data.objects.new('l', l); col.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(cible)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
aire((-4.5, -5, 4.5), (0, 0, 0), 3, 620, (1, .93, .86))
aire((5, -2.5, 3), (0, 0, -.3), 2, 520, (1, .80, .86))
aire((0, 2.2, 4.6), (0, 0, .4), 2, 420, (1, .95, .88))
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs[0].default_value = (1, .9, .84, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .62

# ---------- caméra
cd = bpy.data.cameras.new('c'); cam = bpy.data.objects.new('c', cd); col.objects.link(cam); sc.camera = cam
cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 36; cd.lens = 52
cd.dof.use_dof = True; cd.dof.aperture_fstop = 1.1
def camera(az, el, dist, cible, lens=52, foc=None):
    az = math.radians(az); el = math.radians(el); c = Vector(cible)
    cam.location = c+Vector((math.sin(az)*math.cos(el), -math.cos(az)*math.cos(el), math.sin(el)))*dist
    cam.rotation_euler = (c-cam.location).to_track_quat('-Z', 'Y').to_euler(); cd.lens = lens
    cd.dof.focus_distance = foc if foc else max(.5, dist-1.0)
def montre(gr, oui):
    for o in gr: o.hide_render = not oui
def doux(x): x = max(0, min(1, x)); return x*x*(3-2*x)
CIB = (0, -.25, -.62)

def regle(plan, i):
    femme.rotation_euler = (0, 0, 0)
    if plan == 'demi':                      # 0..299 : orbite lente
        u = i/299; montre(complet, True); montre(defait, False); montre(libres, True)
        camera(-30+58*u, 9+5*math.sin(u*3.1), 8.9-.5*u, CIB)
    elif plan == 'tourne':                  # suite de « demi »
        u = i/20; montre(complet, True); montre(defait, False); montre(libres, True)
        k = 1-(1-min(1, u))**3; femme.rotation_euler = (0, 0, math.radians(34*k)); camera(28, 9, 8.4, CIB)
    elif plan == 'macro':
        u = i/149; montre(complet, True); montre(defait, False); montre(libres, True)
        camera(34-26*u, 26-10*u, 4.0, (.22-.12*u, -.5, .35-1.0*u), 62, 3.05)
    elif plan == 'tour':                    # 0..181 : tour complet puis dérive
        u = min(1, i/80); k = doux(u)*.75+u*.25
        fini = k > .42; montre(complet, True); montre(defait, fini); montre(libres, not fini)
        cache = 38 < k*100 < 66
        montre(miroir, not cache)
        d = max(0, i-80)/101
        camera(360*k+16*d, 9+75*doux(math.sin(math.pi*k)/.74)+3*d, 8.4+.4*math.sin(math.pi*k)-.5*doux(d), CIB if not cache else CIB)

sc.render.engine = 'CYCLES'; cy = sc.cycles
cy.device = 'CPU'; cy.samples = SPP; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .04
cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; cy.max_bounces = 2; cy.diffuse_bounces = 1; cy.glossy_bounces = 1
cy.transmission_bounces = 0; cy.caustics_reflective = cy.caustics_refractive = False; cy.seed = 1
sc.render.use_persistent_data = True
sc.render.resolution_x = W; sc.render.resolution_y = W*16//9; sc.render.resolution_percentage = 100
sc.view_settings.view_transform = 'Standard'
sc.view_settings.exposure = -.62
sc.render.image_settings.file_format = 'JPEG'; sc.render.image_settings.quality = 95
os.makedirs(dossier, exist_ok=True)
import time
for i in range(i0, i1, pas):
    f = os.path.join(os.path.abspath(dossier), f'{plan}{i:04d}.jpg')
    if os.path.exists(f): continue
    t0 = time.time(); regle(plan, i); sc.frame_set(i); sc.render.filepath = f; bpy.ops.render.render(write_still=True)
    print('IMAGE', plan, i, round(time.time()-t0, 1), flush=True)
