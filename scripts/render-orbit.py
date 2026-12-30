"""Das blaue C, ein verdrehtes Glasprofil im Studiolicht.
Blender im Hintergrund, z.B. blender -b -t 8 -P scripts/render-orbit.py -- public/objects 1440 48
"""
from math import sin, cos, radians, pi
from pathlib import Path
import sys
import bpy
from mathutils import Vector

args = sys.argv[sys.argv.index('--')+1:]
out = Path(args[0])
out.mkdir(exist_ok=True, parents=True)
width = int(args[1])
samples = int(args[2])
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = samples
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 10
scene.cycles.transmission_bounces = 8
scene.cycles.glossy_bounces = 6
scene.cycles.sample_clamp_indirect = 7
scene.render.resolution_x = scene.render.resolution_y = width
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'WEBP'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.image_settings.quality = 89
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'
scene.view_settings.exposure = .35
prefs = bpy.context.preferences.addons['cycles'].preferences
try:
    prefs.compute_device_type = 'OPTIX'
    prefs.refresh_devices()
    for dev in prefs.devices:
        dev.use = dev.type == 'OPTIX'
        if dev.use:
            print('Studio', dev.name)
            scene.cycles.device = 'GPU'
except (RuntimeError, TypeError):
    pass
world = bpy.data.worlds.new('Studio')
world.use_nodes = True
scene.world = world
world.node_tree.nodes.get('Background').inputs[0].default_value = (.27, .38, .62, 1)

bpy.ops.object.camera_add(location=(0,0,10))
cam = bpy.context.object
cam.data.type = 'ORTHO'
cam.data.ortho_scale = 6.65
scene.camera = cam

def panel(pos, size, power, color, angle):
    bpy.ops.mesh.primitive_plane_add(location=pos)
    obj = bpy.context.object
    obj.scale = (*size, 1)
    obj.rotation_euler = (-Vector(pos)).to_track_quat('Z', 'Y').to_euler()
    obj.rotation_euler.rotate_axis('Z', angle)
    obj.visible_camera = False
    mat = bpy.data.materials.new('Lichtformer')
    mat.use_nodes = True
    n = mat.node_tree.nodes
    light = n.new('ShaderNodeEmission')
    light.inputs[0].default_value = (*color, 1)
    light.inputs[1].default_value = power
    mat.node_tree.links.new(light.outputs[0],n.get('Material Output').inputs[0])
    obj.data.materials.append(mat)

panel((-3,5,4), (5,1.8), 4, (.90,.96,1), -.3)
panel((2,6,-3), (3,.25), 14, (.65,.86,1), .15)
panel((6,1,1), (.6,5), 10, (.85,.97,1), 1.12)
panel((-5,-2,2), (4,.5), 7, (.31,.6,1), 1.15)
panel((.5,-4,4), (6,.4), 5, (.62,.93,1), -.42)
panel((2,-4,-1), (6,2), .06, (.08,.11,.41), .2)
panel((0,0,-6), (7,6), 1.7, (.73,.87,1), 0)
panel((-.75,-1,6), (5,1.2), .015, (.04,.07,.45), .7)

def glass(name, color, rough, metallic, transmission):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes.get('Principled BSDF').inputs
    p['Base Color'].default_value = (*color, 1)
    p['Roughness'].default_value = rough
    p['Metallic'].default_value = metallic
    p['IOR'].default_value = 1.485
    p['Transmission Weight'].default_value = transmission
    p['Coat Weight'].default_value = .38
    p['Coat Roughness'].default_value = .08
    return m

blue = glass('Kobalt', (.003,.047,.98), .068, .30, .92)
ice = glass('Eis', (.19,.62,1), .072, .21, .99)
indigo = glass('Indigo', (.014,.048,.61), .14, .62, .43)
bpy.ops.object.empty_add()
root = bpy.context.object
root.name = 'Carpantier'
root.rotation_euler = (radians(-17),radians(-24),radians(24))
def rail(w, h, r, offset, mat, name):
    # Gerundeter Querschnitt mit durchgehender Verwindung
    profile=[]
    for i,(dx,dy) in enumerate(((1,1),(-1,1),(-1,-1),(1,-1))):
        for j in range(10):
            a = pi/2 * (i+j/9)
            profile.append((dx*(w-r) + r*cos(a), dy*(h-r)+r*sin(a) + offset))
    pts=[]
    faces=[]
    length = 252
    sides = len(profile)
    for i in range(length+1):
        t = i/length
        a = radians(35+t*303)
        b = radians(-69+237*t+12*sin(a*2))
        radial = Vector((cos(a),sin(a),0))
        forward = Vector((0,0,1))
        center = 2.26*radial + forward * (.46*sin(2*a+.8))
        for x,y in profile:
            pts.append(center + radial*(x*cos(b)-y*sin(b)) + forward*(x*sin(b)+y*cos(b)))
        if i == 0:
            continue
        for j in range(sides):
            l = sides*(i-1)+j
            k = sides*(i-1)+(j+1)%sides
            faces.append((l,l+sides,k+sides,k))
    faces.append(tuple(range(sides)))
    faces.append(tuple(reversed(range(length*sides,(length+1)*sides))))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(pts,[],faces)
    mesh.update()
    obj = bpy.data.objects.new(name,mesh)
    scene.collection.objects.link(obj)
    obj.parent = root
    obj.data.materials.append(mat)
    for p in mesh.polygons:
        p.use_smooth = p.index<len(faces)-2
    bevel = obj.modifiers.new('Fase', 'BEVEL')
    bevel.width = min(h*.45,.055)
    bevel.segments = 6
    bevel.limit_method = 'ANGLE'
    bevel.angle_limit = radians(42)
    return obj

rail(.64,.21,.115,0,blue,'Glaskörper')
rail(.635,.05,.042,.28,ice,'Kante')
rail(.637,.058,.035,-.299,indigo,'Kern')
for i in range(7):
    rail(.595-i*.009,.019,.016,.372+.058*i,ice if i % 3 != 1 else blue,'Lamelle')

for name, angles in [('orbit', (46,10,26)), ('monogramm', (19,-22,-19))]:
    root.rotation_euler = tuple(map(radians,angles))
    scene.render.filepath = str(out/(name+'.webp'))
    bpy.ops.render.render(write_still=True)
