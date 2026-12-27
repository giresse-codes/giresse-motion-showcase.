"""Vidéo 2 : pouces, mains, puzzle, tasse (Blender). python3 objets.py <objet> <dossier> [largeur] [echantillons]"""
import bpy, math, sys, os
import numpy as np
from mathutils import Vector
quoi, dossier = sys.argv[1], sys.argv[2]
W = int(sys.argv[3]) if len(sys.argv) > 3 else 700
SPP = int(sys.argv[4]) if len(sys.argv) > 4 else 32
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; col = sc.collection
def lin(c): return tuple(((x/255)/12.92 if x/255 <= .04045 else ((x/255+.055)/1.055)**2.4) for x in c)+(1,)
def mat(c, rough=.5, metal=0., coat=0., sss=0.):
    m = bpy.data.materials.new('m'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    for k, v in {'Base Color': lin(c), 'Roughness': rough, 'Metallic': metal, 'Coat Weight': coat, 'Subsurface Weight': sss}.items(): b.inputs[k].default_value = v
    return m
def lisse(o):
    for p in o.data.polygons: p.use_smooth = True
def aire(loc, cible, taille, force, c=(1, 1, 1)):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = force; l.size = taille; l.color = c
    o = bpy.data.objects.new('l', l); col.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(cible)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
def chair(chaines, m, voxel=.03):
    """chaînes de boules [(x,y,z,r),...] -> métaballes fondues en une seule peau"""
    mb = bpy.data.metaballs.new('mb'); mb.resolution = voxel; mb.render_resolution = voxel; mb.threshold = .12
    for ch in chaines:
        for a, b in zip(ch[:-1], ch[1:]):
            a = np.array(a); b = np.array(b); n = max(2, int(np.linalg.norm(b[:3]-a[:3])/(.22*min(a[3], b[3])))+1)
            for t in np.linspace(0, 1, n):
                q = a+(b-a)*t; e = mb.elements.new(); e.co = q[:3]; e.radius = q[3]*1.22; e.stiffness = 6.
    o = bpy.data.objects.new('mb', mb); col.objects.link(o); mb.materials.append(m)
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o)
    h = bpy.data.objects.new('peau', me); col.objects.link(h); me.materials.clear(); me.materials.append(m); lisse(h)
    s = h.modifiers.new('s', 'CORRECTIVE_SMOOTH') if False else h.modifiers.new('s', 'SMOOTH'); s.factor = .5; s.iterations = 8
    return h
def ongle(c, rx, ry, rz, rot, m):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, location=c, rotation=rot); o = bpy.context.object
    for v in o.data.vertices:  # superellipse : ongle bien carré-arrondi
        x, y = v.co.x, v.co.y; r = math.hypot(x, y)
        if r < 1e-4: continue
        k = (abs(x/r)**3.2+abs(y/r)**3.2)**(-1/3.2); v.co.x *= k; v.co.y *= k
    o.scale = (rx, ry, rz); o.data.materials.append(m); lisse(o); return o
TONS = {'a': (120, 70, 46), 'b': (84, 48, 33), 'c': (176, 116, 80), 'd': (224, 170, 134)}
cd = bpy.data.cameras.new('c'); cam = bpy.data.objects.new('c', cd); col.objects.link(cam); sc.camera = cam
ratio = 1.; transparent = True
def vise(loc, cible, lens=60):
    cam.location = loc; cam.rotation_euler = (Vector(cible)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); cd.lens = lens
if quoi.startswith('pouce'):
    t = quoi[-1]; P = mat(TONS[t], .42, sss=.1); V = mat((255, 32, 120) if t in 'ac' else (250, 226, 212), .16, coat=1.)
    chair([[(0, 0, 0, .40), (0, -.35, .02, .47), (0, -.8, 0, .45), (0, -1.25, -.02, .41), (.02, -1.75, -.04, .44), (.08, -2.6, -.1, .54), (.2, -3.8, -.2, .70), (.35, -5.6, -.4, .86)]], P)
    ongle((0, -.10, .452), .30, .39, .085, (math.radians(-7), 0, 0), V)
    vise((0, -2.1, 12), (0, -2.1, 0), 60); cd.type = 'ORTHO'; cd.ortho_scale = 5.4; ratio = 2.2
elif quoi.startswith('main'):
    P = mat(TONS['a'], .42, sss=.1); V = mat((255, 32, 120), .16, coat=1.); f = quoi.endswith('ouverte'); d = .34 if f else 0
    # main vue de dessus, qui pince vers le haut de l'image (+y)
    chair([
        [(.55, -2.0, .15, .78), (.35, -1.35, .2, .74), (.15, -1.0, .2, .62)],
        [(.95, -2.0, .15, .74), (.85, -1.4, .2, .70)],
        [(.8, -5.5, -.1, .78), (.75, -3.6, 0, .66), (.75, -2.4, .1, .78)],
        [(.05, -1.0, .32, .40), (-.02+d*.2, -.35, .62, .35), (-.12+d*.6, .32, .42, .30), (-.16+d*.8, .78, .02, .25)],      # index
        [(.62, -.95, .36, .40), (.60, -.25, .66, .35), (.52, .38, .42, .30), (.48, .74, .0, .25)],                        # majeur
        [(1.12, -1.05, .30, .37), (1.16, -.45, .52, .33), (1.08, .05, .28, .28), (1.02, .30, -.08, .24)],                 # annulaire
        [(1.52, -1.35, .20, .32), (1.62, -.92, .34, .28), (1.55, -.55, .12, .24), (1.48, -.36, -.12, .21)],               # auriculaire
        [(.1, -2.1, .05, .52), (-.55-d*.4, -1.45, .02, .42), (-.86-d*.9, -.72, -.05, .35), (-.74-d*1.1, .02, -.12, .29), (-.62-d*1.1, .34, -.14, .25)],  # pouce
    ], P, .035)
    for c, rx, ry, rot in (((-.16+d*.8, .93, .235), .17, .21, (-55, 0, 0)), ((.48, .89, .215), .17, .20, (-55, 0, 0)), ((1.02, .46, .125), .155, .18, (-55, 0, 0)), ((1.48, -.23, .06), .13, .15, (-52, 0, 0)), ((-.66-d*1.1, .25, .165), .19, .25, (-12, -14, 14))):
        ongle(c, rx, ry, .07, tuple(math.radians(q) for q in rot), V)
    vise((.4, -1.9, 12), (.4, -1.9, 0), 60); cd.type = 'ORTHO'; cd.ortho_scale = 6.4; ratio = 1.5
elif quoi.startswith('puzzle'):
    # 4 x 4 pièces, une manquante ; la pièce seule est rendue à part
    import bmesh
    N = 4; C = {}
    rg = np.random.default_rng(2); SH = rg.choice([-1, 1], (N+1, N)); SV = rg.choice([-1, 1], (N, N+1))
    def cote(p, q, s):
        if s == 0: return [np.array(p, float)]
        p = np.array(p, float); q = np.array(q, float); d = q-p; n = np.array([d[1], -d[0]])*s
        pts = [(0, 0), (.36, .0), (.40, .02), (.385, .08)]+[(.5+.135*math.sin(a), .165-.135*math.cos(a)) for a in np.linspace(-.93, -2*math.pi+.93, 18)]+[(.615, .08), (.60, .02), (.64, 0)]
        return [p+d*u+n*v for u, v in pts]
    cols = [(255, 32, 120), (255, 240, 222), (255, 120, 170), (255, 32, 120), (255, 214, 196)]
    ms = [mat(c, .35, coat=.4) for c in cols]
    for i in range(N):
        for j in range(N):
            seule = (i, j) == (2, 1)
            if (quoi == 'puzzle') == seule: continue
            x, y = i-N/2, j-N/2; pts = []
            pts += cote((x, y), (x+1, y), SH[j][i] if j > 0 else 0)
            pts += cote((x+1, y), (x+1, y+1), SV[j][i+1] if i < N-1 else 0)
            pts += cote((x+1, y+1), (x, y+1), -SH[j+1][i] if j < N-1 else 0)
            pts += cote((x, y+1), (x, y), -SV[j][i] if i > 0 else 0)
            bm = bmesh.new(); f = bm.faces.new([bm.verts.new((a[0], a[1], 0)) for a in pts]); f.normal_update()
            if f.normal.z < 0: f.normal_flip()
            me = bpy.data.meshes.new('p'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('p', me); col.objects.link(o)
            me.materials.append(ms[(i*2+j*3) % 5])
            so = o.modifiers.new('s', 'SOLIDIFY'); so.thickness = .22; so.offset = 1
            b = o.modifiers.new('b', 'BEVEL'); b.width = .035; b.segments = 3; b.limit_method = 'ANGLE'
            cx, cy = x+.5, y+.5; o.scale = (.985, .985, 1); o.location = (cx*.015, cy*.015, 0)
    vise((0, -5.5, 9.5), (0, -.1, 0), 62); ratio = 1.
    aire((0, 4, 5), (0, 0, 0), 2, 60)
elif quoi.startswith('tasse'):
    B = mat((255, 32, 120), .22, coat=1.); Cr = mat((255, 240, 222), .35, coat=.5); Caf = mat((70, 34, 20), .08, coat=1.)
    if quoi == 'tasse':
        prof = [(0, 0), (.42, 0), (.52, .05), (.66, .35), (.74, .75), (.78, 1.12), (.80, 1.16), (.76, 1.17), (.72, 1.12), (.66, .72), (.55, .3), (.3, .14), (0, .12)]
        n = 96; v = []; f = []
        for r, z in prof:
            for k in range(n): v.append((r*math.cos(2*math.pi*k/n), r*math.sin(2*math.pi*k/n), z))
        for i in range(len(prof)-1):
            for k in range(n): f.append((i*n+k, i*n+(k+1) % n, (i+1)*n+(k+1) % n, (i+1)*n+k))
        me = bpy.data.meshes.new('t'); me.from_pydata(v, [], f); o = bpy.data.objects.new('t', me); col.objects.link(o); me.materials.append(B); lisse(o)
        s = o.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = 1
        bpy.ops.mesh.primitive_torus_add(major_radius=.34, minor_radius=.075, location=(.95, 0, .66), rotation=(math.radians(90), 0, 0), major_segments=64, minor_segments=24); o = bpy.context.object; o.scale = (.85, 1.05, 1); o.data.materials.append(B); lisse(o)
        bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=.715, depth=.02, location=(0, 0, .99)); bpy.context.object.data.materials.append(Caf)
        vise((0, -8, 2.5), (.12, 0, .56), 100); ratio = 1.
elif quoi == 'ciseaux':
    pass
aire((-4, 1.5, 7), (0, -1, 0), 2.6, 330 if quoi.startswith('puzzle') else 620, (1, .97, .94)); aire((5, -4, 4), (0, -1, 0), 2, 240, (1, .82, .88))
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (1, .93, .9, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .55
sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.samples = SPP; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; cy.max_bounces = 5
sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'; sc.view_settings.exposure = -.45
sc.render.resolution_x = W; sc.render.resolution_y = int(W*ratio); cd.sensor_fit = 'HORIZONTAL' if ratio <= 1 else 'VERTICAL'; cd.sensor_height = 36
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
sc.render.filepath = os.path.join(os.path.abspath(dossier), quoi+'.png'); bpy.ops.render.render(write_still=True)
