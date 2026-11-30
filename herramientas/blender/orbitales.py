"""Orbitales exactos del hidrógeno para IonNom (Blender 4.x, sin interfaz).
Entrada: .obj de las isosuperficies (herramientas/orbitales_isosuperficies.py).
Uso:  blender -b -P herramientas/blender/orbitales.py -- <carpeta_obj> <assets/orbitales-datos.js> [<carpeta_png>]
Blender suaviza y simplifica cada superficie (modificadores Smooth + Decimate), la normaliza y la exporta en base64
(int16 ÷ 500, unidades de a0). Si se da carpeta_png, también renderiza las figuras con Cycles (fases + azul y − rojo)."""
import bpy, bmesh, sys, os, json, base64, struct, math
args = sys.argv[sys.argv.index('--') + 1:]
CARP, SAL = args[0], args[1]
PNG = args[2] if len(args) > 2 else None
OBJETIVO = 2600   # vértices máximos por superficie
ORB = {  # id: (n, l)
  '1s': (1, 0), '2s': (2, 0), '2pz': (2, 1), '3s': (3, 0), '3pz': (3, 1), '3dz2': (3, 2), '3dxy': (3, 2), '3dx2y2': (3, 2), '4fz3': (4, 3)}

def importar(ruta):
    for o in list(bpy.context.selected_objects): o.select_set(False)
    bpy.ops.wm.obj_import(filepath=ruta)
    return bpy.context.selected_objects[0]

def simplificar(o):
    bpy.context.view_layer.objects.active = o
    n = len(o.data.vertices)
    s = o.modifiers.new('suave', 'SMOOTH'); s.factor = 0.6; s.iterations = 6
    bpy.ops.object.modifier_apply(modifier='suave')
    if n > OBJETIVO:
        d = o.modifiers.new('dec', 'DECIMATE'); d.ratio = OBJETIVO / n
        bpy.ops.object.modifier_apply(modifier='dec')
    bpy.ops.object.shade_smooth()
    return o

def datos(o):
    me = o.data
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm, faces=bm.faces[:])
    V = [tuple(v.co) for v in bm.verts]; F = [tuple(v.index for v in f.verts) for f in bm.faces]; bm.free()
    pos = bytearray()
    for v in V:
        for k in range(3): pos += struct.pack('<h', max(-32767, min(32767, int(round(v[k] * 500)))))
    idx = bytearray()
    for f in F:
        for i in f: idx += struct.pack('<H', i)
    return {'p': base64.b64encode(bytes(pos)).decode(), 'i': base64.b64encode(bytes(idx)).decode(), 'nv': len(V)}

SAL_ORB = {}
objs = {}
for nombre, (n, l) in ORB.items():
    partes = []
    for tag, fase in (('pos', 1), ('neg', -1)):
        ruta = os.path.join(CARP, '%s_%s.obj' % (nombre, tag))
        if not os.path.exists(ruta): continue
        o = simplificar(importar(ruta)); d = datos(o); d['f'] = fase; partes.append(d)
        objs.setdefault(nombre, []).append((o, fase))
        print(nombre, tag, d['nv'], 'vértices')
    SAL_ORB[nombre] = {'n': n, 'l': l, 'nr': n - l - 1, 'partes': partes}

with open(SAL, 'w', encoding='utf-8') as f:
    f.write('/* GENERADO por herramientas/orbitales_isosuperficies.py + herramientas/blender/orbitales.py: no editar a mano.\n'
            '   Isosuperficies exactas (90 % de probabilidad) del átomo de hidrógeno; fase + y fase −; int16 ÷ 500 = a0; base64. */\n')
    f.write('window.ORBITALES_DATOS=' + json.dumps(SAL_ORB, separators=(',', ':')) + ';\n')
print('OK', SAL)

if PNG:
    import mathutils
    os.makedirs(PNG, exist_ok=True)
    def mat(rgb, alfa):
        m = bpy.data.materials.new('m'); m.use_nodes = True
        b = m.node_tree.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value = (*rgb, 1); b.inputs['Roughness'].default_value = 0.3
        b.inputs['Alpha'].default_value = alfa
        return m
    AZ, RO = mat((0.10, 0.45, 0.95), 0.75), mat((0.95, 0.22, 0.25), 0.75)
    AZ_T, RO_T = mat((0.10, 0.45, 0.95), 0.40), mat((0.95, 0.22, 0.25), 0.28)   # s con nodos: la cáscara externa transparente deja ver la esfera interior
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 48; sc.cycles.use_denoising = False; sc.cycles.device = 'CPU'
    sc.render.resolution_x = sc.render.resolution_y = 560; sc.render.film_transparent = True
    sc.render.image_settings.color_mode = 'RGBA'
    w = bpy.data.worlds.new('w'); w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.6; sc.world = w
    bpy.ops.object.light_add(type='AREA', location=(40, -30, 60)); bpy.context.object.data.energy = 60000; bpy.context.object.data.size = 60
    bpy.ops.object.light_add(type='AREA', location=(-40, 30, 20)); bpy.context.object.data.energy = 20000; bpy.context.object.data.size = 60
    bpy.ops.object.camera_add(); cam = bpy.context.object; sc.camera = cam; cam.data.lens = 50
    for nombre, lista in objs.items():
        for o in bpy.data.objects:
            if o.type == 'MESH': o.hide_render = True
        ext = 0
        for o, fase in lista:
            o.hide_render = False; o.data.materials.clear(); o.data.materials.append((AZ_T if fase > 0 else RO_T) if nombre in ('2s', '3s') else (AZ if fase > 0 else RO))
            ext = max(ext, max(max(abs(c) for c in v.co) for v in o.data.vertices))
        d = ext * 3.9
        cam.location = (d * 0.62, -d * 0.62, d * 0.5)
        cam.rotation_euler = (-mathutils.Vector(cam.location)).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = os.path.join(PNG, 'orb-%s.png' % nombre); bpy.ops.render.render(write_still=True)
        print('png', nombre)
